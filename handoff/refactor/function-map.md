# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,145、ページの関数の一番上の関数 1,580、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22493 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30268 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29306 | 662 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23866 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22237 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5091 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27165 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25287 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16057 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33703 | 202 | settings | 0520-settings.js |
| openPlot | 13218 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21323 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24505 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31977 | 193 | tools | 0480-tools-1.js |
| openWhole | 8716 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18643 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20317 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19408 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16280 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21115 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31005 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28906 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11003 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25594 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31735 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16845 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15802 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15557 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13895 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20789 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11165 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1527 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2517 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27398 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1399 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10456 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1534 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2023 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2258 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25767 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7864 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2482 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25895 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29179 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1531 | 46 | 2 | keepLine, releaseKept |
| histSel | 1507 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1536 | 7 | 2 | liveCell, liveCellOff |
| page | 1818 | 7 | 2 | setPage, settingsChanged |
| sugData | 12075 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35773 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1507 | 4 | 2 | closeNews, showNews |
| memory | 1509 | 4 | 2 | memAdd, memOp |
| fromBand | 1537 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5068 | 3 | 2 | commit, commitWork |
| stopping | 5068 | 3 | 2 | commit, commitWork |
| skinTip | 35838 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1507 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1536 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1607 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 725 | 1 | 2 | openSettings, saveSettings |
| livePending | 1535 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5068 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11535 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12075 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34520 | 1 | 2 | clearHistImport, importHistory |
| S | 693 | 79 | 1 | openSettings |
| NF | 764 | 45 | 1 | applyNumFmt |
| commaMode | 764 | 36 | 1 | applyNumFmt |
| engineReady | 3085 | 11 | 1 | startEngine |
| ansNos | 1416 | 8 | 1 | setAnsNos |
| PRO | 986 | 6 | 1 | proChanged |
| keysFolded | 2067 | 6 | 1 | foldKeys |
| dualKeys | 2023 | 5 | 1 | applyDualKeys |
| histTouching | 1550 | 4 | 1 | histTouchEnd |
| rpnKeys | 1976 | 4 | 1 | buildKeypad |
| digitsSeen | 26610 | 4 | 1 | digitsMark |
| histReveal | 1540 | 3 | 1 | revealHistLine |
| pinch | 1667 | 3 | 1 | bindPinch |
| engineName | 34033 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1535 | 2 | 1 | showPreview |
| progEl | 2195 | 2 | 1 | progBand |
| previewTimer | 3085 | 2 | 1 | exprChanged |
| busyTimer | 5068 | 2 | 1 | commitWork |
| flashTimer | 5362 | 2 | 1 | flashRecorded |
| heldTimer | 340 | 1 | 1 | heldNote |
| fitScales | 644 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 310 | 1 | — | 0020-helpers.js |
| trf | 313 | 1 | — | 0020-helpers.js |
| debounce | 318 | 1 | — | 0020-helpers.js |
| vibrate | 319 | 1 | — | 0020-helpers.js |
| own | 323 | 1 | — | 0020-helpers.js |
| toast | 328 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 341 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 346 | 4 | — | 0020-helpers.js |
| copyText | 352 | 4 | — | 0020-helpers.js |
| openUrl | 356 | 4 | — | 0020-helpers.js |
| manualLang | 370 | 1 | — | 0020-helpers.js |
| manualUrl | 371 | 1 | — | 0020-helpers.js |
| manualPdf | 372 | 1 | — | 0020-helpers.js |
| loadManual | 373 | 11 | — | 0020-helpers.js |
| openManualWeb | 385 | 4 | — | 0020-helpers.js |
| openManual | 390 | 13 | — | 0020-helpers.js |
| renderManual | 403 | 32 | — | 0020-helpers.js |
| manualGo | 435 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 504 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 622 | 1 | — | 0040-settings.js |
| clampText | 623 | 1 | — | 0040-settings.js |
| textFactor | 624 | 1 | — | 0040-settings.js |
| textScale | 625 | 1 | — | 0040-settings.js |
| histScale | 626 | 1 | — | 0040-settings.js |
| wrapMode | 634 | 1 | — | 0040-settings.js |
| wrapChars | 635 | 1 | — | 0040-settings.js |
| applyWrap | 636 | 5 | — | 0040-settings.js |
| applyTextSize | 645 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 661 | 5 | refitT | 0040-settings.js |
| setTextFactor | 668 | 8 | — | 0040-settings.js |
| saveSettings | 726 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 746 | 4 | — | 0050-number-format.js |
| localeFormat | 753 | 11 | — | 0050-number-format.js |
| groupLike | 771 | 14 | — | 0050-number-format.js |
| applyNumFmt | 786 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 808 | 13 | — | 0050-number-format.js |
| isDigit | 821 | 1 | — | 0050-number-format.js |
| ungroupDots | 827 | 4 | — | 0050-number-format.js |
| toInternal | 831 | 10 | — | 0050-number-format.js |
| toDisplay | 842 | 8 | — | 0050-number-format.js |
| mathSource | 865 | 13 | — | 0050-number-format.js |
| commaMath | 879 | 17 | — | 0050-number-format.js |
| decSign | 897 | 1 | — | 0050-number-format.js |
| digitSpaces | 909 | 21 | — | 0050-number-format.js |
| groupedRun | 933 | 11 | — | 0050-number-format.js |
| formatProblem | 945 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 987 | 8 | — | 0060-pro.js |
| proOffered | 995 | 1 | — | 0060-pro.js |
| hasPro | 996 | 1 | — | 0060-pro.js |
| proGate | 1067 | 6 | — | 0060-pro.js |
| maxPrecision | 1073 | 1 | — | 0060-pro.js |
| try3dLeft | 1083 | 4 | — | 0060-pro.js |
| can3d | 1087 | 1 | — | 0060-pro.js |
| may3d | 1089 | 1 | — | 0060-pro.js |
| open3dOk | 1091 | 6 | — | 0060-pro.js |
| startTry3d | 1097 | 6 | — | 0060-pro.js |
| endTry3d | 1104 | 7 | — | 0060-pro.js |
| showTry3d | 1111 | 1 | — | 0060-pro.js |
| trycadLeft | 1116 | 1 | — | 0060-pro.js |
| trycadMark | 1120 | 1 | — | 0060-pro.js |
| trycadWasOn | 1121 | 1 | — | 0060-pro.js |
| cadOk | 1122 | 12 | — | 0060-pro.js |
| endTrycad | 1134 | 6 | — | 0060-pro.js |
| left3d | 1142 | 6 | — | 0060-pro.js |
| reviewApi | 1172 | 4 | — | 0060-pro.js |
| reviewRec | 1176 | 1 | — | 0060-pro.js |
| installTime | 1184 | 6 | — | 0060-pro.js |
| reviewWhy | 1191 | 22 | — | 0060-pro.js |
| reviewMoment | 1214 | 6 | — | 0060-pro.js |
| askReview | 1220 | 6 | — | 0060-pro.js |
| reviewNote | 1226 | 1 | — | 0060-pro.js |
| noteUse | 1232 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1237 | 9 | — | 0060-pro.js |
| reviewDone | 1247 | 7 | — | 0060-pro.js |
| decimalsOnly | 1261 | 1 | — | 0060-pro.js |
| optsFor | 1262 | 4 | — | 0060-pro.js |
| addNotes | 1269 | 4 | — | 0060-pro.js |
| exactBeside | 1276 | 4 | — | 0060-pro.js |
| plainerForms | 1280 | 16 | — | 0060-pro.js |
| engineOpts | 1296 | 7 | — | 0060-pro.js |
| timeLimit | 1306 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1324 | 14 | — | 0070-history.js |
| histLineCheck | 1364 | 16 | — | 0070-history.js |
| validAnsNo | 1380 | 1 | — | 0070-history.js |
| histNoOf | 1398 | 1 | — | 0070-history.js |
| numberLines | 1401 | 6 | histNo | 0070-history.js |
| ansSkip | 1415 | 1 | — | 0070-history.js |
| setAnsNos | 1424 | 4 | ansNos | 0070-history.js |
| ansOf | 1430 | 13 | — | 0070-history.js |
| ansFollowHistory | 1445 | 12 | — | 0070-history.js |
| ansNowIndex | 1458 | 6 | — | 0070-history.js |
| toAsk | 1479 | 1 | — | 0070-history.js |
| askUses | 1480 | 16 | — | 0070-history.js |
| saveHistoryNow | 1497 | 1 | — | 0070-history.js |
| trimHistory | 1500 | 6 | — | 0070-history.js |
| clip | 1512 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1561 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1567 | 1 | — | 0080-elements-1.js |
| histUser | 1568 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1569 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1595 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1610 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1621 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1643 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1649 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1668 | 1 | — | 0080-elements-1.js |
| pinchApply | 1671 | 9 | — | 0080-elements-1.js |
| freezeLong | 1684 | 9 | — | 0080-elements-1.js |
| thawLong | 1693 | 1 | — | 0080-elements-1.js |
| bindPinch | 1694 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1804 | 1 | — | 0080-elements-1.js |
| makeKey | 1843 | 44 | — | 0080-elements-1.js |
| bindPress | 1890 | 26 | — | 0080-elements-1.js |
| openVarPop | 1919 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1933 | 1 | — | 0080-elements-1.js |
| symPage | 1937 | 22 | — | 0080-elements-1.js |
| symFields | 1960 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1977 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2025 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2048 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2049 | 12 | — | 0080-elements-1.js |
| foldKeys | 2068 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2084 | 35 | — | 0080-elements-1.js |
| setPage | 2119 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2132 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2145 | 9 | — | 0080-elements-1.js |
| progOn | 2165 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2166 | 4 | — | 0080-elements-1.js |
| progType | 2171 | 7 | — | 0080-elements-1.js |
| progInt | 2179 | 5 | — | 0080-elements-1.js |
| progParts | 2184 | 11 | — | 0080-elements-1.js |
| progBand | 2196 | 10 | progEl | 0080-elements-1.js |
| progSave | 2206 | 1 | — | 0080-elements-1.js |
| rpnClean | 2222 | 9 | — | 0080-elements-1.js |
| rpnItem | 2232 | 8 | — | 0080-elements-1.js |
| rpnLine | 2241 | 1 | — | 0080-elements-1.js |
| rpnFill | 2243 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2250 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2257 | 1 | — | 0080-elements-1.js |
| rpnSave | 2259 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2260 | 1 | — | 0080-elements-1.js |
| rpnKey | 2264 | 7 | — | 0080-elements-1.js |
| rpnArg | 2274 | 14 | — | 0080-elements-1.js |
| rpnWork | 2291 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2301 | 1 | — | 0080-elements-1.js |
| rpnTake | 2302 | 15 | — | 0080-elements-1.js |
| rpnOp | 2317 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2342 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2353 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2364 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2370 | 7 | — | 0080-elements-1.js |
| rpnShown | 2381 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2394 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2425 | 6 | — | 0080-elements-1.js |
| progRefresh | 2432 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2437 | 37 | — | 0080-elements-1.js |
| offerUndo | 2483 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2488 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2506 | 8 | — | 0080-elements-1.js |
| tgt | 2518 | 1 | — | 0080-elements-1.js |
| targetChanged | 2519 | 1 | — | 0080-elements-1.js |
| boxSelected | 2521 | 1 | — | 0080-elements-1.js |
| insert | 2522 | 32 | — | 0080-elements-1.js |
| naturalKey | 2559 | 17 | — | 0080-elements-1.js |
| naturalMove | 2578 | 11 | — | 0080-elements-1.js |
| mlOn | 2596 | 1 | — | 0080-elements-1.js |
| mlLoad | 2597 | 10 | — | 0080-elements-1.js |
| mlSetup | 2608 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2637 | 1 | — | 0080-elements-1.js |
| mlFromField | 2640 | 12 | — | 0080-elements-1.js |
| mlChanged | 2653 | 12 | — | 0080-elements-1.js |
| mlTidy | 2668 | 5 | — | 0080-elements-1.js |
| mlWords | 2674 | 5 | — | 0080-elements-1.js |
| mlTeX | 2684 | 15 | — | 0080-elements-1.js |
| mlInsert | 2700 | 11 | — | 0080-elements-1.js |
| mlAction | 2712 | 9 | — | 0080-elements-1.js |
| action | 2721 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2811 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2929 | 14 | — | 0080-elements-1.js |
| autosize | 2943 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2965 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2972 | 15 | — | 0080-elements-1.js |
| revealX | 2987 | 15 | — | 0080-elements-1.js |
| focusExpr | 3002 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3020 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3052 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3068 | 7 | — | 0090-elements-2.js |
| normalizeField | 3075 | 7 | — | 0090-elements-2.js |
| noteField | 3092 | 9 | — | 0090-elements-2.js |
| stepField | 3101 | 13 | — | 0090-elements-2.js |
| syncTyping | 3116 | 1 | — | 0090-elements-2.js |
| exprChanged | 3117 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3138 | 1 | — | 0090-elements-2.js |
| updateMathView | 3142 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3172 | 8 | — | 0090-elements-2.js |
| mathMarks | 3183 | 9 | — | 0090-elements-2.js |
| naturalSource | 3195 | 8 | — | 0090-elements-2.js |
| revealAt | 3203 | 10 | — | 0090-elements-2.js |
| revealIn | 3214 | 5 | — | 0090-elements-2.js |
| inputNotes | 3252 | 84 | — | 0090-elements-2.js |
| withNotes | 3337 | 10 | — | 0090-elements-2.js |
| previewFor | 3349 | 25 | — | 0090-elements-2.js |
| previewAnswer | 3375 | 9 | — | 0090-elements-2.js |
| previewRefs | 3387 | 9 | — | 0090-elements-2.js |
| runPreview | 3396 | 29 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3431 | 16 | — | 0090-elements-2.js |
| shownText | 3448 | 6 | — | 0090-elements-2.js |
| displayResult | 3454 | 6 | — | 0090-elements-2.js |
| copyResultText | 3462 | 5 | — | 0090-elements-2.js |
| latexOf | 3470 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3504 | 20 | — | 0090-elements-2.js |
| ungroupText | 3526 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3532 | 4 | — | 0090-elements-2.js |
| resultText | 3536 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3547 | 40 | — | 0090-elements-2.js |
| supText | 3600 | 1 | — | 0090-elements-2.js |
| topApprox | 3602 | 13 | — | 0090-elements-2.js |
| resultLines | 3616 | 7 | — | 0090-elements-2.js |
| hasUnits | 3624 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3629 | 7 | — | 0090-elements-2.js |
| numberNodes | 3639 | 41 | — | 0090-elements-2.js |
| plainInto | 3681 | 13 | — | 0090-elements-2.js |
| groupText | 3700 | 14 | — | 0090-elements-2.js |
| mathWords | 3718 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3782 | 8 | — | 0090-elements-2.js |
| mjLoad | 3796 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3816 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3853 | 7 | — | 0090-elements-2.js |
| showResult | 3860 | 20 | — | 0090-elements-2.js |
| showReply | 3880 | 1 | — | 0090-elements-2.js |
| fitLines | 3883 | 27 | — | 0090-elements-2.js |
| mathResult | 3916 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4056 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4057 | 6 | — | 0090-elements-2.js |
| endsOpen | 4064 | 1 | — | 0090-elements-2.js |
| localMessage | 4065 | 13 | — | 0090-elements-2.js |
| sayable | 4086 | 1 | — | 0090-elements-2.js |
| POLE | 4087 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4088 | 1 | — | 0090-elements-2.js |
| typedCall | 4090 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4101 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4114 | 1 | — | 0100-giac-1.js |
| casKind | 4115 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4134 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4146 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4156 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4166 | 10 | — | 0100-giac-1.js |
| casHint | 4177 | 13 | — | 0100-giac-1.js |
| casLoad | 4193 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4197 | 9 | — | 0100-giac-1.js |
| casFailText | 4208 | 1 | — | 0100-giac-1.js |
| casPlain | 4215 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4216 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4221 | 6 | — | 0100-giac-1.js |
| casSame | 4229 | 5 | — | 0100-giac-1.js |
| casNum | 4250 | 6 | — | 0100-giac-1.js |
| casClose | 4258 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4263 | 1 | — | 0100-giac-1.js |
| listOf | 4264 | 1 | — | 0100-giac-1.js |
| casCheck | 4265 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4373 | 5 | — | 0100-giac-1.js |
| casDefinite | 4383 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4435 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4467 | 23 | — | 0100-giac-1.js |
| topSplit | 4491 | 9 | — | 0100-giac-1.js |
| casAngled | 4506 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4512 | 12 | — | 0100-giac-1.js |
| casTry | 4524 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4659 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4678 | 65 | — | 0100-giac-1.js |
| topArgs | 4744 | 10 | — | 0100-giac-1.js |
| engineForm | 4758 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4759 | 77 | — | 0100-giac-1.js |
| exactAgain | 4847 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4858 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4895 | 15 | — | 0100-giac-1.js |
| quantityName | 4910 | 1 | — | 0100-giac-1.js |
| dimText | 4912 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4924 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4929 | 25 | — | 0100-giac-1.js |
| showPreview | 4962 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4974 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4975 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4976 | 36 | — | 0100-giac-1.js |
| inchHint | 5015 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5026 | 1 | — | 0100-giac-1.js |
| symbolNote | 5029 | 20 | — | 0100-giac-1.js |
| inchNote | 5049 | 11 | — | 0100-giac-1.js |
| cutMessage | 5061 | 6 | — | 0100-giac-1.js |
| commit | 5079 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5091 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5356 | 1 | — | 0100-giac-1.js |
| keptStale | 5357 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5359 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5363 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5370 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5414 | 19 | — | 0100-giac-1.js |
| releaseKept | 5435 | 31 | kept | 0100-giac-1.js |
| keptCut | 5471 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5519 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5542 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5552 | 16 | — | 0100-giac-1.js |
| definitionMade | 5568 | 27 | — | 0100-giac-1.js |
| setInput | 5595 | 8 | — | 0100-giac-1.js |
| hasAns | 5609 | 1 | — | 0110-giac-2.js |
| ansResolved | 5610 | 13 | — | 0110-giac-2.js |
| ansAgain | 5628 | 22 | ansLater | 0110-giac-2.js |
| announce | 5673 | 7 | — | 0110-giac-2.js |
| formBoxes | 5706 | 1 | — | 0110-giac-2.js |
| cfRow | 5708 | 1 | — | 0110-giac-2.js |
| cfCol | 5709 | 1 | — | 0110-giac-2.js |
| cfOp | 5710 | 1 | — | 0110-giac-2.js |
| cfBig | 5711 | 1 | — | 0110-giac-2.js |
| cfT | 5712 | 1 | — | 0110-giac-2.js |
| cfLbl | 5713 | 1 | — | 0110-giac-2.js |
| textWidth | 5813 | 1 | — | 0110-giac-2.js |
| cfTeX | 5815 | 1 | — | 0110-giac-2.js |
| renderTeX | 5816 | 4 | — | 0110-giac-2.js |
| scanBox | 5824 | 11 | — | 0110-giac-2.js |
| boxText | 5836 | 5 | — | 0110-giac-2.js |
| isName | 5841 | 1 | — | 0110-giac-2.js |
| asUnknown | 5844 | 5 | — | 0110-giac-2.js |
| formUnknown | 5852 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5854 | 9 | — | 0110-giac-2.js |
| formVar | 5864 | 5 | — | 0110-giac-2.js |
| formValue | 5869 | 10 | — | 0110-giac-2.js |
| eqNames | 5880 | 4 | — | 0110-giac-2.js |
| countEq | 5884 | 1 | — | 0110-giac-2.js |
| formProblems | 5886 | 36 | — | 0110-giac-2.js |
| formMissing | 5923 | 9 | — | 0110-giac-2.js |
| openForm | 5933 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6056 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6118 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6142 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6192 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6196 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6231 | 7 | — | 0110-giac-2.js |
| showCellPos | 6238 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6243 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6271 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6281 | 1 | — | 0110-giac-2.js |
| buildEquations | 6282 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6316 | 2 | — | 0110-giac-2.js |
| removeEquation | 6318 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6329 | 6 | — | 0110-giac-2.js |
| eqSide | 6336 | 5 | — | 0110-giac-2.js |
| solveExpr | 6341 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6355 | 4 | — | 0110-giac-2.js |
| closeForm | 6359 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6371 | 4 | — | 0110-giac-2.js |
| focusBox | 6378 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6387 | 11 | — | 0110-giac-2.js |
| formEnter | 6401 | 17 | — | 0110-giac-2.js |
| formChanged | 6418 | 67 | — | 0110-giac-2.js |
| revealResult | 6489 | 14 | — | 0110-giac-2.js |
| formInsert | 6504 | 17 | — | 0110-giac-2.js |
| formCalculate | 6521 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6554 | 8 | — | 0110-giac-2.js |
| formRestore | 6562 | 8 | — | 0110-giac-2.js |
| formRemember | 6571 | 19 | — | 0110-giac-2.js |
| keepDraft | 6593 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6598 | 5 | — | 0110-giac-2.js |
| formStep | 6604 | 14 | — | 0110-giac-2.js |
| formClear | 6618 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6629 | 23 | — | 0110-giac-2.js |
| matrixCells | 6653 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6663 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6676 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6693 | 11 | — | 0110-giac-2.js |
| pasteValue | 6706 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6714 | 10 | — | 0110-giac-2.js |
| pastedValues | 6725 | 12 | — | 0110-giac-2.js |
| pasteText | 6739 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6745 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6812 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6821 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6850 | 27 | — | 0110-giac-2.js |
| parseBlock | 6877 | 17 | — | 0110-giac-2.js |
| formPaste | 6894 | 42 | — | 0110-giac-2.js |
| splitTop | 6938 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6949 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6992 | 8 | — | 0110-giac-2.js |
| hasX | 7006 | 1 | — | 0110-giac-2.js |
| hasVar | 7007 | 1 | — | 0110-giac-2.js |
| r6 | 7008 | 1 | — | 0110-giac-2.js |
| eqVars | 7009 | 4 | — | 0110-giac-2.js |
| formGraphable | 7013 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7033 | 11 | — | 0110-giac-2.js |
| around | 7044 | 1 | — | 0110-giac-2.js |
| pairText | 7045 | 1 | — | 0110-giac-2.js |
| formGraph | 7046 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7130 | 11 | — | 0120-giac-3.js |
| plotSystem | 7142 | 15 | — | 0120-giac-3.js |
| matrixRows | 7168 | 15 | — | 0120-giac-3.js |
| graphRoute | 7183 | 32 | — | 0120-giac-3.js |
| graphOf | 7215 | 23 | — | 0120-giac-3.js |
| graphLabel | 7239 | 2 | — | 0120-giac-3.js |
| plottable | 7246 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7255 | 1 | — | 0120-giac-3.js |
| beforeClose | 7257 | 4 | — | 0120-giac-3.js |
| selectBox | 7263 | 17 | — | 0120-giac-3.js |
| firstPart | 7282 | 5 | — | 0120-giac-3.js |
| referenceParts | 7300 | 1 | — | 0120-giac-3.js |
| referenceText | 7301 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7302 | 1 | — | 0120-giac-3.js |
| lineRefs | 7304 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7305 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7327 | 16 | — | 0120-giac-3.js |
| rowValue | 7348 | 7 | — | 0120-giac-3.js |
| insertText | 7358 | 7 | — | 0120-giac-3.js |
| wrapValue | 7365 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7379 | 7 | — | 0120-giac-3.js |
| roundHowText | 7387 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7393 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7418 | 4 | — | 0120-giac-3.js |
| halfUlp | 7423 | 5 | — | 0120-giac-3.js |
| keptValue | 7435 | 7 | — | 0120-giac-3.js |
| applyUnc | 7444 | 10 | — | 0120-giac-3.js |
| settlePM | 7458 | 1 | — | 0120-giac-3.js |
| settleUnc | 7463 | 21 | — | 0120-giac-3.js |
| pmRight | 7502 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7503 | 1 | — | 0120-giac-3.js |
| lossKind | 7504 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7519 | 1 | — | 0120-giac-3.js |
| lossFound | 7522 | 17 | — | 0120-giac-3.js |
| settleLoss | 7541 | 31 | — | 0120-giac-3.js |
| lossPreview | 7574 | 6 | — | 0120-giac-3.js |
| decParts | 7582 | 6 | — | 0120-giac-3.js |
| sigDigits | 7589 | 1 | — | 0120-giac-3.js |
| roundSig | 7591 | 12 | — | 0120-giac-3.js |
| decAgree | 7604 | 7 | — | 0120-giac-3.js |
| curPrecision | 7612 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7616 | 1 | — | 0120-giac-3.js |
| ansBack | 7632 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7651 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7654 | 1 | — | 0120-giac-3.js |
| bigTried | 7655 | 1 | — | 0120-giac-3.js |
| hpGet | 7656 | 1 | — | 0120-giac-3.js |
| selUnc | 7660 | 5 | — | 0120-giac-3.js |
| lineUsable | 7666 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7668 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7672 | 5 | — | 0120-giac-3.js |
| refApprox | 7678 | 10 | — | 0120-giac-3.js |
| refineRefs | 7692 | 30 | — | 0120-giac-3.js |
| lineAgain | 7727 | 1 | — | 0120-giac-3.js |
| bigExact | 7728 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7770 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7782 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7788 | 4 | — | 0120-giac-3.js |
| insertResult | 7793 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7831 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7840 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7842 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7848 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7849 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7857 | 1 | — | 0120-giac-3.js |
| renderHistory | 7865 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7904 | 4 | — | 0120-giac-3.js |
| drawOlder | 7908 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7923 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7927 | 12 | — | 0120-giac-3.js |
| historyItem | 7940 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8003 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8029 | 16 | — | 0120-giac-3.js |
| oneItems | 8051 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8052 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8053 | 11 | — | 0120-giac-3.js |
| oneLines | 8064 | 14 | — | 0120-giac-3.js |
| edgeFade | 8080 | 6 | — | 0120-giac-3.js |
| fadeSel | 8090 | 1 | — | 0120-giac-3.js |
| fadesIn | 8091 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8104 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8113 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8139 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8190 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8191 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8199 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8233 | 89 | — | 0120-giac-3.js |
| functionOfX | 8325 | 8 | — | 0120-giac-3.js |
| outerParens | 8334 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8353 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8412 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8422 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8432 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8445 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8449 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8461 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8473 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8476 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8496 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8502 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8503 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8510 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8537 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8557 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8670 | 39 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8716 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8905 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8970 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9002 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9022 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10134 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10146 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10169 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10172 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10176 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10193 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10197 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10198 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10210 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10221 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10283 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10322 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10440 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10482 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10489 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10490 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10503 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10504 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10505 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10511 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10537 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10545 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10611 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10653 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10662 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10671 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10680 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10690 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10704 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10720 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10725 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10737 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10738 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10739 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10741 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10744 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10751 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10763 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10764 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10766 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10775 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10778 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10789 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10790 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10807 | 8 | — | 0150-a-line-of-the.js |
| memValue | 10819 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10833 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10834 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10836 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10883 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10901 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10909 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10930 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10931 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10942 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10955 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10989 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11003 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11157 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11166 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11184 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11193 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11214 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11220 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11241 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11247 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11257 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11272 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11304 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11309 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11348 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11376 | 17 | — | 0150-a-line-of-the.js |
| panel | 11395 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11440 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11507 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11515 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11536 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11541 | 14 | — | 0160-examples.js |
| runStarter | 11555 | 6 | nextOpts | 0160-examples.js |
| useExample | 11705 | 5 | — | 0160-examples.js |
| openExamples | 11710 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11744 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11779 | 7 | — | 0170-catalogs.js |
| catName | 11823 | 1 | — | 0170-catalogs.js |
| openCatalog | 11942 | 73 | — | 0170-catalogs.js |
| catalogRow | 12015 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12048 | 11 | — | 0170-catalogs.js |
| useItem | 12059 | 5 | — | 0170-catalogs.js |
| unitText | 12101 | 5 | — | 0170-catalogs.js |
| loadSugData | 12106 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12113 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12141 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12157 | 15 | — | 0170-catalogs.js |
| unitsIn | 12174 | 14 | — | 0170-catalogs.js |
| unitNote | 12188 | 1 | — | 0170-catalogs.js |
| conversionChips | 12190 | 13 | — | 0170-catalogs.js |
| nameChips | 12205 | 40 | — | 0170-catalogs.js |
| unitCategory | 12246 | 4 | — | 0170-catalogs.js |
| showSuggest | 12250 | 11 | — | 0170-catalogs.js |
| applySuggest | 12262 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12283 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12325 | 62 | — | 0170-catalogs.js |
| argContext | 12392 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12410 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12446 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12474 | 1 | — | 0180-plot.js |
| topParts | 12476 | 12 | — | 0180-plot.js |
| topEquals | 12489 | 9 | — | 0180-plot.js |
| lineItems | 12501 | 28 | — | 0180-plot.js |
| equal2dKey | 12533 | 1 | — | 0180-plot.js |
| equal2dFor | 12534 | 9 | — | 0180-plot.js |
| plotItems | 12543 | 7 | — | 0180-plot.js |
| itemDefines | 12553 | 1 | — | 0180-plot.js |
| boxKind | 12567 | 1 | — | 0180-plot.js |
| tRange | 12569 | 1 | — | 0180-plot.js |
| sampleCurve | 12571 | 27 | — | 0180-plot.js |
| marchCells | 12600 | 48 | — | 0180-plot.js |
| gridAxis | 12648 | 1 | — | 0180-plot.js |
| computeImplicit | 12650 | 50 | — | 0180-plot.js |
| implicitWindow | 12701 | 8 | — | 0180-plot.js |
| shownExpr | 12712 | 1 | — | 0180-plot.js |
| setItems | 12713 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12753 | 1 | — | 0190-sliders.js |
| sliderLetters | 12755 | 13 | — | 0190-sliders.js |
| withSliders | 12769 | 4 | — | 0190-sliders.js |
| sliderOf | 12776 | 9 | — | 0190-sliders.js |
| sliderSet | 12785 | 5 | — | 0190-sliders.js |
| sliderNum | 12791 | 5 | — | 0190-sliders.js |
| sliderValues | 12796 | 5 | — | 0190-sliders.js |
| sliderShown | 12801 | 1 | — | 0190-sliders.js |
| sliderBox | 12804 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12930 | 22 | — | 0190-sliders.js |
| sliderGif | 12954 | 39 | — | 0190-sliders.js |
| frameWithBand | 12994 | 12 | — | 0190-sliders.js |
| closedCurve | 13008 | 6 | — | 0190-sliders.js |
| selfCrossings | 13020 | 35 | — | 0190-sliders.js |
| crossesItself | 13055 | 38 | — | 0190-sliders.js |
| overlapShare | 13096 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13132 | 1 | — | 0190-sliders.js |
| curveValue | 13133 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13147 | 23 | — | 0190-sliders.js |
| computeCurves | 13170 | 9 | — | 0190-sliders.js |
| curvesBox | 13180 | 8 | — | 0190-sliders.js |
| drawCurves | 13188 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13208 | 10 | — | 0190-sliders.js |
| openPlot | 13218 | 197 | — | 0190-sliders.js |
| openPlotWith | 13423 | 30 | — | 0190-sliders.js |
| askEngine | 13459 | 4 | — | 0190-sliders.js |
| numValue | 13467 | 4 | — | 0190-sliders.js |
| exactText | 13472 | 4 | — | 0190-sliders.js |
| applyPending | 13477 | 45 | — | 0190-sliders.js |
| compute | 13522 | 92 | — | 0190-sliders.js |
| autoView | 13614 | 50 | — | 0190-sliders.js |
| ctlRoom | 13665 | 4 | — | 0190-sliders.js |
| withoutRoom | 13670 | 5 | — | 0190-sliders.js |
| gifRoom | 13676 | 5 | — | 0190-sliders.js |
| niceStep | 13681 | 6 | — | 0190-sliders.js |
| engineNum | 13688 | 3 | — | 0190-sliders.js |
| fmt | 13692 | 7 | — | 0190-sliders.js |
| gridValues | 13701 | 8 | — | 0190-sliders.js |
| viewOk | 13710 | 4 | — | 0190-sliders.js |
| draw | 13714 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13825 | 27 | — | 0190-sliders.js |
| shortValue | 13854 | 10 | — | 0190-sliders.js |
| zoom | 13864 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13895 | 134 | — | 0190-sliders.js |
| showPoint | 14029 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14055 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14104 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14105 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14110 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14126 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14130 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14131 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14146 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14173 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14183 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14204 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14256 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14260 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14261 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14263 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14272 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14283 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14294 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14305 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14329 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14342 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14363 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14370 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14377 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14396 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14414 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14416 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14429 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14456 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14458 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14463 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14476 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14484 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14486 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14505 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14528 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14534 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14541 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14560 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14586 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14598 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14611 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14618 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14619 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14621 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14622 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14628 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14645 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14672 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14740 | 56 | — | 0230-area.js |
| syncAreaBox | 14797 | 8 | — | 0230-area.js |
| setAreaOpen | 14807 | 11 | — | 0230-area.js |
| revToggled | 14820 | 11 | — | 0230-area.js |
| revFailed | 14839 | 6 | — | 0230-area.js |
| revLit | 14845 | 1 | — | 0230-area.js |
| revTo3d | 14846 | 25 | — | 0230-area.js |
| revHint | 14873 | 13 | — | 0230-area.js |
| revReady | 14888 | 7 | — | 0230-area.js |
| buildShapes | 14899 | 27 | — | 0230-area.js |
| buildShapes2d | 14926 | 1 | — | 0230-area.js |
| drawShape2d | 14929 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14940 | 19 | — | 0230-area.js |
| areaG | 14959 | 1 | — | 0230-area.js |
| areaTyped | 14963 | 1 | — | 0230-area.js |
| areaPairChanged | 14964 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15031 | 16 | — | 0230-area.js |
| findCrossings | 15049 | 32 | — | 0230-area.js |
| niceNumber | 15083 | 14 | — | 0230-area.js |
| short | 15097 | 1 | — | 0230-area.js |
| numberPart | 15099 | 4 | — | 0230-area.js |
| splitRoots | 15104 | 8 | — | 0230-area.js |
| computeArea | 15115 | 10 | — | 0230-area.js |
| areaKey | 15126 | 4 | — | 0230-area.js |
| showAreaMode | 15130 | 7 | — | 0230-area.js |
| setAreaMode | 15137 | 11 | — | 0230-area.js |
| revealArea | 15149 | 9 | — | 0230-area.js |
| computeAreaOnly | 15159 | 72 | — | 0230-area.js |
| numberPartVec | 15231 | 1 | — | 0230-area.js |
| seriesY | 15234 | 11 | — | 0230-area.js |
| drawArea | 15245 | 88 | — | 0230-area.js |
| fmtK | 15334 | 5 | — | 0230-area.js |
| revState | 15340 | 4 | — | 0230-area.js |
| revUndoable | 15344 | 12 | — | 0230-area.js |
| revRestore | 15356 | 7 | — | 0230-area.js |
| revOpen | 15364 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15383 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15384 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15386 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15391 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15401 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15404 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15417 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15451 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15458 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15466 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15486 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15496 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15500 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15555 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15557 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15695 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15722 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15802 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15946 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15978 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15991 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16007 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16008 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16010 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16022 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16035 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16042 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16046 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16057 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16263 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16280 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16446 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16464 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16467 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16491 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16511 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16518 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16543 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16556 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16622 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16736 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16771 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16784 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16814 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16836 | 1 | — | 0260-volume.js |
| shapeTo3d | 16838 | 7 | — | 0260-volume.js |
| buildVolume3d | 16845 | 143 | — | 0260-volume.js |
| volumeAuto | 16990 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17002 | 6 | — | 0260-volume.js |
| drawSphere | 17010 | 25 | — | 0260-volume.js |
| clearVolume | 17036 | 8 | — | 0260-volume.js |
| setVolumeShade | 17046 | 15 | — | 0260-volume.js |
| solidNow | 17069 | 7 | — | 0260-volume.js |
| showSolidValues | 17076 | 17 | — | 0260-volume.js |
| solidRefresh | 17094 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17099 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17106 | 30 | — | 0260-volume.js |
| volumeSetup | 17137 | 10 | — | 0260-volume.js |
| realRegion | 17157 | 9 | — | 0260-volume.js |
| findRealRegion | 17166 | 58 | — | 0260-volume.js |
| signChanges | 17225 | 9 | — | 0260-volume.js |
| polar | 17234 | 1 | — | 0260-volume.js |
| regionExpr | 17237 | 6 | — | 0260-volume.js |
| regionNumeric | 17245 | 10 | — | 0260-volume.js |
| regionDigits | 17256 | 1 | — | 0260-volume.js |
| regionExact | 17262 | 1 | — | 0260-volume.js |
| regionIntegral | 17265 | 9 | — | 0260-volume.js |
| aboutValue | 17275 | 1 | — | 0260-volume.js |
| computeVolume | 17278 | 32 | — | 0260-volume.js |
| encOffer | 17313 | 9 | — | 0260-volume.js |
| computeSurface | 17324 | 64 | — | 0260-volume.js |
| encD | 17411 | 1 | — | 0260-volume.js |
| encGrid | 17413 | 5 | — | 0260-volume.js |
| encParts | 17419 | 22 | — | 0260-volume.js |
| encEdge | 17443 | 14 | — | 0260-volume.js |
| nearSimples | 17458 | 12 | — | 0260-volume.js |
| nearSimple | 17470 | 1 | — | 0260-volume.js |
| shiftSq | 17472 | 1 | — | 0260-volume.js |
| encValues | 17474 | 1 | — | 0260-volume.js |
| encRound | 17476 | 39 | — | 0260-volume.js |
| encRect | 17517 | 33 | — | 0260-volume.js |
| encSum | 17552 | 28 | — | 0260-volume.js |
| encNumeric | 17582 | 6 | — | 0260-volume.js |
| encText | 17589 | 12 | — | 0260-volume.js |
| encExpr | 17603 | 13 | — | 0260-volume.js |
| encIntegral | 17618 | 20 | — | 0260-volume.js |
| encRegion | 17641 | 34 | — | 0260-volume.js |
| computeEnclosed | 17676 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17766 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17767 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17781 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17798 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17800 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17899 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17971 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17988 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17988 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17990 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17997 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18012 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18020 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18026 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18060 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18070 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18082 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18166 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18172 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18190 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18263 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18265 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18274 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18299 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18330 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18396 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18416 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18429 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18440 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18441 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18447 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18497 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18498 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18504 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18528 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18537 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18568 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18575 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18578 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18585 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18603 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18607 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18630 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18637 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18642 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18643 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18826 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18839 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18889 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18897 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18913 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18947 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18965 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18966 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18973 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18979 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18991 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18996 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19011 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19030 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19051 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19101 | 10 | — | 0290-3d-plot-1.js |
| labText | 19112 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19115 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19116 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19127 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19142 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19147 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19166 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19181 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19210 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19212 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19214 | 1 | — | 0290-3d-plot-1.js |
| digits | 19216 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19226 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19230 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19237 | 29 | — | 0290-3d-plot-1.js |
| digText | 19267 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19276 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19278 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19280 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19284 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19296 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19376 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19385 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19401 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19408 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19577 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19604 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19633 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19654 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19666 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19679 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19692 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19752 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19755 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19784 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19862 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19893 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19935 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19981 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19988 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19994 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20003 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20008 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20014 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20015 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20016 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20020 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20021 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20022 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20030 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20082 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20106 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20163 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20193 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20224 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20248 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20255 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20310 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20317 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20528 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20547 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20590 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20593 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20594 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20596 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20600 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20606 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20721 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20769 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20789 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20924 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20937 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20994 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21115 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21280 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21323 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21523 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21544 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21546 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21557 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21576 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21607 | 1 | — | 0310-3d-plot-3.js |
| pp | 21609 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21612 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21619 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21629 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21636 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21674 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21714 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21722 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21729 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21759 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21761 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21768 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21785 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21799 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21874 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21989 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22059 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22088 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22141 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22166 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22225 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22237 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22489 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22493 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23276 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23289 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23310 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23341 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23561 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23562 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23564 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23573 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23574 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23576 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23579 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23580 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23586 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23597 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23598 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23611 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23644 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23656 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23676 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23699 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23723 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23744 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23759 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23779 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23804 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23814 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23837 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23866 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24390 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24396 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24398 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24417 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24475 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24479 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24485 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24493 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24505 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24707 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24710 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24713 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24714 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24715 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24741 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24748 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24760 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24769 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24789 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24812 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24818 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24822 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24841 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24879 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24923 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24957 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24959 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24960 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24966 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24968 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24980 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24993 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25005 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25016 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25035 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25048 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25070 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25077 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25089 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25094 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25139 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25167 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25182 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25219 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25287 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25498 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25523 | 14 | — | 0380-user-definitions.js |
| noteNames | 25538 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25554 | 26 | — | 0380-user-definitions.js |
| renameDef | 25584 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25593 | 1 | — | 0380-user-definitions.js |
| openDefs | 25594 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25741 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25749 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25768 | 9 | — | 0390-exchange-rates.js |
| openRates | 25777 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25811 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25821 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25822 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25831 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25842 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25852 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25896 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25917 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25929 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25942 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25955 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25956 | 28 | — | 0400-history-search-selection.js |
| selKey | 25989 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25990 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26014 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26039 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26047 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26075 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26083 | 12 | — | 0400-history-search-selection.js |
| selMore | 26095 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26168 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26173 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26185 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26186 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26202 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26211 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26236 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26261 | 12 | — | 0410-memory-keys.js |
| showMemory | 26273 | 6 | — | 0410-memory-keys.js |
| memOp | 26285 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26302 | 3 | — | 0410-memory-keys.js |
| memAdd | 26305 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26355 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26372 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26382 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26388 | 5 | — | 0420-what-is-new.js |
| closeNews | 26395 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26396 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26441 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26464 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26465 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26468 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26479 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26481 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26510 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26520 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26525 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26534 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26584 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26586 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26602 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26611 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26620 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26638 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26660 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26678 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26687 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26704 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26707 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26713 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26722 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26732 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26743 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26766 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26787 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26788 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26802 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26808 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26814 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26829 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26933 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26940 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26968 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26974 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26983 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26990 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26999 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27004 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27009 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27010 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27011 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27020 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27025 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27036 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27043 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27067 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27070 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27087 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27118 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27125 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27128 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27131 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27135 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27146 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27165 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27383 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27401 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27403 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27411 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27414 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27423 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27430 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27437 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27465 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27466 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27470 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27482 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27496 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27558 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27591 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27680 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27693 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27726 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27789 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27791 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27827 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27834 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27836 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27837 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27839 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27839 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27840 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27842 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27844 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27845 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27848 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27852 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27852 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27854 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27855 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27856 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27858 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27860 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27873 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27879 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27882 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27883 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27887 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27948 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27958 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27968 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28071 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28146 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28196 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28269 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28309 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28314 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28320 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28378 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28385 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28387 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28407 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28408 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28409 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28411 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28414 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28415 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28461 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28476 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28480 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28486 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28492 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28538 | 1 | — | 0450-conversion.js |
| fuelFrom | 28539 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28542 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28561 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28563 | 5 | — | 0460-statistics-1.js |
| statNum | 28569 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28584 | 5 | — | 0460-statistics-1.js |
| statVal | 28593 | 4 | — | 0460-statistics-1.js |
| statPlain | 28605 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28616 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28628 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28640 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28653 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28660 | 4 | — | 0460-statistics-1.js |
| statMedian | 28670 | 1 | — | 0460-statistics-1.js |
| statSum | 28674 | 5 | — | 0460-statistics-1.js |
| statOne | 28680 | 17 | — | 0460-statistics-1.js |
| allSame | 28700 | 1 | — | 0460-statistics-1.js |
| statLine | 28703 | 17 | — | 0460-statistics-1.js |
| statR2 | 28722 | 10 | — | 0460-statistics-1.js |
| statModels | 28733 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28852 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28862 | 14 | — | 0460-statistics-1.js |
| slipKey | 28904 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28906 | 155 | — | 0460-statistics-1.js |
| importDecode | 29076 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29093 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29114 | 7 | — | 0460-statistics-1.js |
| importParse | 29122 | 33 | — | 0460-statistics-1.js |
| importFailText | 29155 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29166 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29181 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29256 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29280 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29286 | 2 | — | 0460-statistics-1.js |
| noteWord | 29290 | 1 | — | 0460-statistics-1.js |
| noteUses | 29292 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29306 | 662 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29973 | 9 | — | 0460-statistics-1.js |
| DISTS | 29983 | 7 | — | 0460-statistics-1.js |
| distCheck | 29992 | 7 | — | 0460-statistics-1.js |
| distPdf | 30000 | 14 | — | 0460-statistics-1.js |
| distMoments | 30035 | 7 | — | 0470-statistics-2.js |
| distRange | 30042 | 8 | — | 0470-statistics-2.js |
| distExpr | 30056 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30073 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30116 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30144 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30160 | 8 | — | 0470-statistics-2.js |
| tickNum | 30168 | 1 | — | 0470-statistics-2.js |
| binStep | 30172 | 10 | — | 0470-statistics-2.js |
| statPoly | 30183 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30204 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30206 | 1 | — | 0470-statistics-2.js |
| statsNow | 30212 | 1 | — | 0470-statistics-2.js |
| statsWith | 30219 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30231 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30254 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30268 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31005 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31370 | 1 | — | 0480-tools-1.js |
| toolMatches | 31371 | 6 | — | 0480-tools-1.js |
| toolTexts | 31382 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31395 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31404 | 4 | — | 0480-tools-1.js |
| toolMoment | 31413 | 1 | — | 0480-tools-1.js |
| toolCopy | 31414 | 1 | — | 0480-tools-1.js |
| toolKeep | 31415 | 1 | — | 0480-tools-1.js |
| toolMemo | 31417 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31418 | 1 | — | 0480-tools-1.js |
| itApi | 31419 | 8 | — | 0480-tools-1.js |
| loadCAD | 31428 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31434 | 4 | — | 0480-tools-1.js |
| cadApi | 31438 | 12 | — | 0480-tools-1.js |
| openCAD | 31450 | 4 | — | 0480-tools-1.js |
| pickCad | 31456 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31481 | 8 | — | 0480-tools-1.js |
| cadArrived | 31489 | 26 | — | 0480-tools-1.js |
| loadAR | 31516 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31519 | 4 | — | 0480-tools-1.js |
| arApi | 31525 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31532 | 3 | — | 0480-tools-1.js |
| loadTech | 31538 | 4 | — | 0480-tools-1.js |
| jsonOf | 31542 | 1 | — | 0480-tools-1.js |
| techApi | 31543 | 23 | — | 0480-tools-1.js |
| openTech | 31566 | 3 | — | 0480-tools-1.js |
| addToolLine | 31571 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31584 | 1 | — | 0480-tools-1.js |
| itKindOf | 31589 | 15 | — | 0480-tools-1.js |
| itWork | 31604 | 4 | — | 0480-tools-1.js |
| itPreview | 31609 | 8 | — | 0480-tools-1.js |
| itCommit | 31618 | 8 | — | 0480-tools-1.js |
| updateItBand | 31629 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31645 | 3 | — | 0480-tools-1.js |
| useTool | 31648 | 11 | — | 0480-tools-1.js |
| toolRow | 31659 | 5 | — | 0480-tools-1.js |
| openTools | 31664 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31707 | 2 | — | 0480-tools-1.js |
| PV | 31710 | 23 | — | 0480-tools-1.js |
| PHYS | 31735 | 144 | — | 0480-tools-1.js |
| sigDigits | 31880 | 8 | — | 0480-tools-1.js |
| sigRound | 31890 | 13 | — | 0480-tools-1.js |
| unitShow | 31904 | 1 | — | 0480-tools-1.js |
| supNum | 31905 | 1 | — | 0480-tools-1.js |
| unitDim | 31908 | 8 | — | 0480-tools-1.js |
| physValue | 31918 | 11 | — | 0480-tools-1.js |
| physParse | 31930 | 6 | — | 0480-tools-1.js |
| physSolve | 31937 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31977 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32178 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32179 | 1 | — | 0480-tools-1.js |
| prRng | 32182 | 5 | — | 0480-tools-1.js |
| prGcd | 32187 | 1 | — | 0480-tools-1.js |
| prQ | 32188 | 1 | — | 0480-tools-1.js |
| prQtext | 32189 | 1 | — | 0480-tools-1.js |
| prPoly | 32192 | 9 | — | 0480-tools-1.js |
| prMake | 32202 | 75 | — | 0480-tools-1.js |
| prSteps | 32278 | 1 | — | 0480-tools-1.js |
| prAsk | 32279 | 6 | — | 0480-tools-1.js |
| prAnswer | 32286 | 8 | — | 0480-tools-1.js |
| prParts | 32295 | 7 | — | 0480-tools-1.js |
| prJudge | 32303 | 23 | — | 0480-tools-1.js |
| prHint | 32327 | 11 | — | 0480-tools-1.js |
| prRedo | 32338 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32339 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32340 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32344 | 2 | — | 0480-tools-1.js |
| prIsIT | 32346 | 1 | — | 0480-tools-1.js |
| prSub | 32347 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32348 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32349 | 76 | — | 0480-tools-1.js |
| prAskIT | 32425 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32451 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32463 | 18 | — | 0480-tools-1.js |
| prHintIT | 32482 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32510 | 32 | — | 0480-tools-1.js |
| itGoName | 32658 | 6 | — | 0490-tools-2.js |
| itGo | 32664 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32669 | 23 | — | 0490-tools-2.js |
| openITIndex | 32692 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32706 | 13 | — | 0490-tools-2.js |
| prPrint | 32719 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32729 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32839 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32923 | 1 | — | 0490-tools-2.js |
| cardOf | 32932 | 1 | — | 0490-tools-2.js |
| levelName | 32933 | 1 | — | 0490-tools-2.js |
| openLearn | 32934 | 30 | — | 0490-tools-2.js |
| cardGraph | 32965 | 34 | — | 0490-tools-2.js |
| cardExample | 33002 | 18 | — | 0490-tools-2.js |
| cardSection | 33020 | 1 | — | 0490-tools-2.js |
| symLearned | 33037 | 1 | — | 0490-tools-2.js |
| symDictInto | 33038 | 26 | — | 0490-tools-2.js |
| symExample | 33066 | 5 | — | 0490-tools-2.js |
| symSlider | 33072 | 25 | — | 0490-tools-2.js |
| openSymCard | 33098 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33125 | 33 | — | 0490-tools-2.js |
| openCard | 33159 | 34 | — | 0490-tools-2.js |
| autoArgs | 33194 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33204 | 27 | — | 0490-tools-2.js |
| keyWhere | 33235 | 8 | — | 0490-tools-2.js |
| howShown | 33243 | 1 | — | 0490-tools-2.js |
| howGo | 33244 | 1 | — | 0490-tools-2.js |
| howRow | 33245 | 9 | — | 0490-tools-2.js |
| cardForLine | 33255 | 24 | — | 0490-tools-2.js |
| cardKeys | 33280 | 1 | — | 0490-tools-2.js |
| cardHow | 33285 | 7 | — | 0490-tools-2.js |
| lsE | 33293 | 1 | — | 0490-tools-2.js |
| lsS | 33294 | 1 | — | 0490-tools-2.js |
| lessonFill | 33305 | 10 | — | 0490-tools-2.js |
| prHow | 33316 | 1 | — | 0490-tools-2.js |
| unitSheet | 33319 | 10 | — | 0490-tools-2.js |
| newestLine | 33332 | 1 | — | 0490-tools-2.js |
| openToolId | 33333 | 1 | — | 0490-tools-2.js |
| open3dTry | 33334 | 7 | — | 0490-tools-2.js |
| needLine | 33341 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33342 | 36 | — | 0490-tools-2.js |
| openAppCard | 33378 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33397 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33402 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33410 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33422 | 8 | — | 0500-lists.js |
| openLists | 33430 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33440 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33499 | 2 | — | 0510-result-actions.js |
| copyActs | 33501 | 1 | — | 0510-result-actions.js |
| valueSheet | 33502 | 6 | — | 0510-result-actions.js |
| resultSheet | 33510 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33524 | 7 | — | 0510-result-actions.js |
| keepResult | 33536 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33703 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33905 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33942 | 10 | — | 0520-settings.js |
| fitBar | 33958 | 8 | — | 0520-settings.js |
| fitEntry | 33976 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33992 | 10 | — | 0520-settings.js |
| precisionSheet | 34003 | 14 | — | 0520-settings.js |
| cycle | 34017 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34043 | 5 | — | 0530-about.js |
| shareApp | 34049 | 6 | — | 0530-about.js |
| sendFeedback | 34057 | 9 | — | 0530-about.js |
| openAbout | 34066 | 51 | — | 0530-about.js |
| loadLicenses | 34118 | 10 | — | 0530-about.js |
| openLicenses | 34128 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34158 | 1 | — | 0540-pro.js |
| proPrompt | 34164 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34201 | 5 | — | 0540-pro.js |
| openTerms | 34209 | 1 | — | 0540-pro.js |
| cautionLine | 34215 | 4 | — | 0540-pro.js |
| joinSentences | 34220 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34225 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34237 | 1 | — | 0540-pro.js |
| PRO_LINE | 34239 | 24 | — | 0540-pro.js |
| PRO_INFO | 34264 | 32 | — | 0540-pro.js |
| proFeatures | 34300 | 7 | — | 0540-pro.js |
| proIco | 34330 | 6 | — | 0540-pro.js |
| freeFeatures | 34337 | 6 | — | 0540-pro.js |
| openPro | 34343 | 7 | — | 0540-pro.js |
| proStrip | 34354 | 18 | — | 0540-pro.js |
| fillPro | 34372 | 78 | — | 0540-pro.js |
| buyPro | 34450 | 4 | — | 0540-pro.js |
| restorePro | 34454 | 5 | — | 0540-pro.js |
| proChanged | 34460 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34476 | 30 | — | 0550-export.js |
| plainNumber | 34511 | 4 | — | 0550-export.js |
| clearHistImport | 34523 | 4 | histImport | 0550-export.js |
| importHistory | 34527 | 6 | histImport | 0550-export.js |
| csvContext | 34548 | 6 | — | 0550-export.js |
| readContext | 34554 | 13 | — | 0550-export.js |
| mapSnapshot | 34567 | 1 | — | 0550-export.js |
| fitFormOk | 34572 | 1 | — | 0550-export.js |
| histArith | 34578 | 28 | — | 0550-export.js |
| histValueOk | 34606 | 1 | — | 0550-export.js |
| histDec | 34614 | 1 | — | 0550-export.js |
| histKindCell | 34622 | 1 | — | 0550-export.js |
| histValueCell | 34629 | 1 | — | 0550-export.js |
| histSolFits | 34632 | 9 | — | 0550-export.js |
| histValueFits | 34644 | 21 | — | 0550-export.js |
| histToolFromFile | 34669 | 15 | — | 0550-export.js |
| histKeyExpr | 34685 | 1 | — | 0550-export.js |
| histFromComma | 34687 | 7 | — | 0550-export.js |
| histFromFile | 34698 | 6 | — | 0550-export.js |
| histExprFromFile | 34707 | 4 | — | 0550-export.js |
| histMinute | 34713 | 1 | — | 0550-export.js |
| histFileSame | 34726 | 23 | — | 0550-export.js |
| histAnswerKey | 34752 | 6 | — | 0550-export.js |
| histSameLine | 34761 | 2 | — | 0550-export.js |
| renumberRead | 34767 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34782 | 6 | — | 0550-export.js |
| parseHistoryFile | 34789 | 91 | — | 0550-export.js |
| histCsvKey | 34905 | 1 | — | 0550-export.js |
| readHistoryFile | 34914 | 85 | histPinned | 0550-export.js |
| historyFileText | 35003 | 1 | — | 0550-export.js |
| exportHistory | 35006 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35037 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35042 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35050 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35060 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35066 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35075 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35093 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35123 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35146 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35153 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35188 | 7 | — | 0570-back-pause.js |
| resetKeys | 35199 | 5 | — | 0570-back-pause.js |
| resetSheet | 35204 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35229 | 12 | — | 0570-back-pause.js |
| undoReady | 35243 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35247 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35249 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35252 | 7 | — | 0570-back-pause.js |
| resetAll | 35259 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35289 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35295 | 10 | — | 0570-back-pause.js |
| resetUndo | 35305 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35365 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35374 | 4 | — | 0570-back-pause.js |
| plainObj | 35378 | 1 | — | 0570-back-pause.js |
| keptInner | 35380 | 1 | — | 0570-back-pause.js |
| nameOk | 35382 | 1 | — | 0570-back-pause.js |
| textOk | 35383 | 1 | — | 0570-back-pause.js |
| defVarOk | 35384 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35385 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35388 | 2 | — | 0570-back-pause.js |
| backupValue | 35391 | 53 | — | 0570-back-pause.js |
| backupCheck | 35447 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35496 | 4 | — | 0570-back-pause.js |
| utf8Size | 35521 | 10 | — | 0570-back-pause.js |
| megabytes | 35531 | 1 | — | 0570-back-pause.js |
| groupedInt | 35532 | 1 | — | 0570-back-pause.js |
| backupOver | 35534 | 35 | — | 0570-back-pause.js |
| backupData | 35570 | 23 | — | 0570-back-pause.js |
| backupExport | 35593 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35630 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35644 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35662 | 13 | — | 0570-back-pause.js |
| backupArrived | 35676 | 7 | — | 0570-back-pause.js |
| backupSheet | 35684 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35714 | 12 | — | 0570-back-pause.js |
| backupApply | 35726 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35774 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35775 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35808 | 3 | — | 0580-boot.js |
| activeSkin | 35811 | 1 | — | 0580-boot.js |
| skinFace | 35813 | 6 | — | 0580-boot.js |
| openSettingAt | 35820 | 8 | — | 0580-boot.js |
| openThemes | 35829 | 5 | — | 0580-boot.js |
| closeSkinTip | 35839 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35840 | 21 | skinTip | 0580-boot.js |
| tellBars | 35864 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35874 | 7 | — | 0580-boot.js |
| addKeyHint | 35882 | 4 | — | 0580-boot.js |
| syncKeyHints | 35886 | 6 | — | 0580-boot.js |
| fitKeyHints | 35894 | 13 | — | 0580-boot.js |
| applyTheme | 35908 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35939 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35963 | 20 | — | 0580-boot.js |
| chooseLanguage | 35986 | 5 | — | 0580-boot.js |
| langAutoLabel | 35992 | 5 | — | 0580-boot.js |
| langAutoNote | 35997 | 1 | — | 0580-boot.js |
| setLanguage | 35998 | 25 | — | 0580-boot.js |
| boot | 36047 | 28 | — | 0580-boot.js |
| startupMark | 36080 | 8 | — | 0580-boot.js |
| startEngine | 36088 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
