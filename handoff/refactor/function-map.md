# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,115、ページの関数の一番上の関数 1,580、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22457 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30227 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29265 | 662 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23830 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22201 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5091 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27127 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25251 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16024 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33660 | 202 | settings | 0520-settings.js |
| openPlot | 13193 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21287 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24469 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31936 | 191 | tools | 0480-tools-1.js |
| openWhole | 8715 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18610 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20281 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19372 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16247 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21079 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30964 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28865 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11002 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25558 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31694 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16812 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15769 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15524 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13870 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20753 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11164 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1527 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2517 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27357 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1399 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10455 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1534 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2023 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2258 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25731 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7864 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2482 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25859 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29138 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1531 | 46 | 2 | keepLine, releaseKept |
| histSel | 1507 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1536 | 7 | 2 | liveCell, liveCellOff |
| page | 1818 | 7 | 2 | setPage, settingsChanged |
| sugData | 12050 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35743 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1507 | 4 | 2 | closeNews, showNews |
| memory | 1509 | 4 | 2 | memAdd, memOp |
| fromBand | 1537 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5068 | 3 | 2 | commit, commitWork |
| stopping | 5068 | 3 | 2 | commit, commitWork |
| skinTip | 35808 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1507 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1536 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1607 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 725 | 1 | 2 | openSettings, saveSettings |
| livePending | 1535 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5068 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11510 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12050 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34477 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26572 | 4 | 1 | digitsMark |
| histReveal | 1540 | 3 | 1 | revealHistLine |
| pinch | 1667 | 3 | 1 | bindPinch |
| engineName | 33990 | 3 | 1 | startEngine |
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
| oneItems | 8050 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8051 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8052 | 11 | — | 0120-giac-3.js |
| oneLines | 8063 | 14 | — | 0120-giac-3.js |
| edgeFade | 8079 | 6 | — | 0120-giac-3.js |
| fadeSel | 8089 | 1 | — | 0120-giac-3.js |
| fadesIn | 8090 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8103 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8112 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8138 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8189 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8190 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8198 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8232 | 89 | — | 0120-giac-3.js |
| functionOfX | 8324 | 8 | — | 0120-giac-3.js |
| outerParens | 8333 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8352 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8411 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8421 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8431 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8444 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8448 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8460 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8472 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8475 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8495 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8501 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8502 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8509 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8536 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8556 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8669 | 39 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8715 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8904 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8969 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9001 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9021 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10133 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10145 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10168 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10171 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10175 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10192 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10196 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10197 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10209 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10220 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10282 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10321 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10439 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10481 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10488 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10489 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10502 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10503 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10504 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10510 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10536 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10544 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10610 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10652 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10661 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10670 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10679 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10689 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10703 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10719 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10724 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10736 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10737 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10738 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10740 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10743 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10750 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10762 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10763 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10765 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10774 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10777 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10788 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10789 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10806 | 8 | — | 0150-a-line-of-the.js |
| memValue | 10818 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10832 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10833 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10835 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10882 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10900 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10908 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10929 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10930 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10941 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10954 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10988 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11002 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11156 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11165 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11183 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11192 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11213 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11219 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11240 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11246 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11256 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11271 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11303 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11308 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11347 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11372 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11416 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11483 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11491 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11511 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11516 | 14 | — | 0160-examples.js |
| runStarter | 11530 | 6 | nextOpts | 0160-examples.js |
| useExample | 11680 | 5 | — | 0160-examples.js |
| openExamples | 11685 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11719 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11754 | 7 | — | 0170-catalogs.js |
| catName | 11798 | 1 | — | 0170-catalogs.js |
| openCatalog | 11917 | 73 | — | 0170-catalogs.js |
| catalogRow | 11990 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12023 | 11 | — | 0170-catalogs.js |
| useItem | 12034 | 5 | — | 0170-catalogs.js |
| unitText | 12076 | 5 | — | 0170-catalogs.js |
| loadSugData | 12081 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12088 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12116 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12132 | 15 | — | 0170-catalogs.js |
| unitsIn | 12149 | 14 | — | 0170-catalogs.js |
| unitNote | 12163 | 1 | — | 0170-catalogs.js |
| conversionChips | 12165 | 13 | — | 0170-catalogs.js |
| nameChips | 12180 | 40 | — | 0170-catalogs.js |
| unitCategory | 12221 | 4 | — | 0170-catalogs.js |
| showSuggest | 12225 | 11 | — | 0170-catalogs.js |
| applySuggest | 12237 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12258 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12300 | 62 | — | 0170-catalogs.js |
| argContext | 12367 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12385 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12421 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12449 | 1 | — | 0180-plot.js |
| topParts | 12451 | 12 | — | 0180-plot.js |
| topEquals | 12464 | 9 | — | 0180-plot.js |
| lineItems | 12476 | 28 | — | 0180-plot.js |
| equal2dKey | 12508 | 1 | — | 0180-plot.js |
| equal2dFor | 12509 | 9 | — | 0180-plot.js |
| plotItems | 12518 | 7 | — | 0180-plot.js |
| itemDefines | 12528 | 1 | — | 0180-plot.js |
| boxKind | 12542 | 1 | — | 0180-plot.js |
| tRange | 12544 | 1 | — | 0180-plot.js |
| sampleCurve | 12546 | 27 | — | 0180-plot.js |
| marchCells | 12575 | 48 | — | 0180-plot.js |
| gridAxis | 12623 | 1 | — | 0180-plot.js |
| computeImplicit | 12625 | 50 | — | 0180-plot.js |
| implicitWindow | 12676 | 8 | — | 0180-plot.js |
| shownExpr | 12687 | 1 | — | 0180-plot.js |
| setItems | 12688 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12728 | 1 | — | 0190-sliders.js |
| sliderLetters | 12730 | 13 | — | 0190-sliders.js |
| withSliders | 12744 | 4 | — | 0190-sliders.js |
| sliderOf | 12751 | 9 | — | 0190-sliders.js |
| sliderSet | 12760 | 5 | — | 0190-sliders.js |
| sliderNum | 12766 | 5 | — | 0190-sliders.js |
| sliderValues | 12771 | 5 | — | 0190-sliders.js |
| sliderShown | 12776 | 1 | — | 0190-sliders.js |
| sliderBox | 12779 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12905 | 22 | — | 0190-sliders.js |
| sliderGif | 12929 | 39 | — | 0190-sliders.js |
| frameWithBand | 12969 | 12 | — | 0190-sliders.js |
| closedCurve | 12983 | 6 | — | 0190-sliders.js |
| selfCrossings | 12995 | 35 | — | 0190-sliders.js |
| crossesItself | 13030 | 38 | — | 0190-sliders.js |
| overlapShare | 13071 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13107 | 1 | — | 0190-sliders.js |
| curveValue | 13108 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13122 | 23 | — | 0190-sliders.js |
| computeCurves | 13145 | 9 | — | 0190-sliders.js |
| curvesBox | 13155 | 8 | — | 0190-sliders.js |
| drawCurves | 13163 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13183 | 10 | — | 0190-sliders.js |
| openPlot | 13193 | 197 | — | 0190-sliders.js |
| openPlotWith | 13398 | 30 | — | 0190-sliders.js |
| askEngine | 13434 | 4 | — | 0190-sliders.js |
| numValue | 13442 | 4 | — | 0190-sliders.js |
| exactText | 13447 | 4 | — | 0190-sliders.js |
| applyPending | 13452 | 45 | — | 0190-sliders.js |
| compute | 13497 | 92 | — | 0190-sliders.js |
| autoView | 13589 | 50 | — | 0190-sliders.js |
| ctlRoom | 13640 | 4 | — | 0190-sliders.js |
| withoutRoom | 13645 | 5 | — | 0190-sliders.js |
| gifRoom | 13651 | 5 | — | 0190-sliders.js |
| niceStep | 13656 | 6 | — | 0190-sliders.js |
| engineNum | 13663 | 3 | — | 0190-sliders.js |
| fmt | 13667 | 7 | — | 0190-sliders.js |
| gridValues | 13676 | 8 | — | 0190-sliders.js |
| viewOk | 13685 | 4 | — | 0190-sliders.js |
| draw | 13689 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13800 | 27 | — | 0190-sliders.js |
| shortValue | 13829 | 10 | — | 0190-sliders.js |
| zoom | 13839 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13870 | 134 | — | 0190-sliders.js |
| showPoint | 14004 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14030 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14079 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14080 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14085 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14101 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14105 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14106 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14121 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14148 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14158 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14179 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14231 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14235 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14236 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14238 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14247 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14258 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14269 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14280 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14304 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14317 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14338 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14345 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14352 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14371 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14389 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14391 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14404 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14431 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14433 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14438 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14451 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14459 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14461 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14480 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14503 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14509 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14516 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14535 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14561 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14573 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14586 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14593 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14594 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14596 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14597 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14603 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14620 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14647 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14715 | 56 | — | 0230-area.js |
| syncAreaBox | 14772 | 8 | — | 0230-area.js |
| setAreaOpen | 14782 | 11 | — | 0230-area.js |
| revToggled | 14795 | 11 | — | 0230-area.js |
| revFailed | 14814 | 6 | — | 0230-area.js |
| revLit | 14820 | 1 | — | 0230-area.js |
| revTo3d | 14821 | 25 | — | 0230-area.js |
| revHint | 14848 | 5 | — | 0230-area.js |
| revReady | 14855 | 7 | — | 0230-area.js |
| buildShapes | 14866 | 27 | — | 0230-area.js |
| buildShapes2d | 14893 | 1 | — | 0230-area.js |
| drawShape2d | 14896 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14907 | 19 | — | 0230-area.js |
| areaG | 14926 | 1 | — | 0230-area.js |
| areaTyped | 14930 | 1 | — | 0230-area.js |
| areaPairChanged | 14931 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14998 | 16 | — | 0230-area.js |
| findCrossings | 15016 | 32 | — | 0230-area.js |
| niceNumber | 15050 | 14 | — | 0230-area.js |
| short | 15064 | 1 | — | 0230-area.js |
| numberPart | 15066 | 4 | — | 0230-area.js |
| splitRoots | 15071 | 8 | — | 0230-area.js |
| computeArea | 15082 | 10 | — | 0230-area.js |
| areaKey | 15093 | 4 | — | 0230-area.js |
| showAreaMode | 15097 | 7 | — | 0230-area.js |
| setAreaMode | 15104 | 11 | — | 0230-area.js |
| revealArea | 15116 | 9 | — | 0230-area.js |
| computeAreaOnly | 15126 | 72 | — | 0230-area.js |
| numberPartVec | 15198 | 1 | — | 0230-area.js |
| seriesY | 15201 | 11 | — | 0230-area.js |
| drawArea | 15212 | 88 | — | 0230-area.js |
| fmtK | 15301 | 5 | — | 0230-area.js |
| revState | 15307 | 4 | — | 0230-area.js |
| revUndoable | 15311 | 12 | — | 0230-area.js |
| revRestore | 15323 | 7 | — | 0230-area.js |
| revOpen | 15331 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15350 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15351 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15353 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15358 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15368 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15371 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15384 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15418 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15425 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15433 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15453 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15463 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15467 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15522 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15524 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15662 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15689 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15769 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15913 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15945 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15958 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15974 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15975 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15977 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15989 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16002 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16009 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16013 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16024 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16230 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16247 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16413 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16431 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16434 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16458 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16478 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16485 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16510 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16523 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16589 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16703 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16738 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16751 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16781 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16803 | 1 | — | 0260-volume.js |
| shapeTo3d | 16805 | 7 | — | 0260-volume.js |
| buildVolume3d | 16812 | 143 | — | 0260-volume.js |
| volumeAuto | 16957 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16969 | 6 | — | 0260-volume.js |
| drawSphere | 16977 | 25 | — | 0260-volume.js |
| clearVolume | 17003 | 8 | — | 0260-volume.js |
| setVolumeShade | 17013 | 15 | — | 0260-volume.js |
| solidNow | 17036 | 7 | — | 0260-volume.js |
| showSolidValues | 17043 | 17 | — | 0260-volume.js |
| solidRefresh | 17061 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17066 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17073 | 30 | — | 0260-volume.js |
| volumeSetup | 17104 | 10 | — | 0260-volume.js |
| realRegion | 17124 | 9 | — | 0260-volume.js |
| findRealRegion | 17133 | 58 | — | 0260-volume.js |
| signChanges | 17192 | 9 | — | 0260-volume.js |
| polar | 17201 | 1 | — | 0260-volume.js |
| regionExpr | 17204 | 6 | — | 0260-volume.js |
| regionNumeric | 17212 | 10 | — | 0260-volume.js |
| regionDigits | 17223 | 1 | — | 0260-volume.js |
| regionExact | 17229 | 1 | — | 0260-volume.js |
| regionIntegral | 17232 | 9 | — | 0260-volume.js |
| aboutValue | 17242 | 1 | — | 0260-volume.js |
| computeVolume | 17245 | 32 | — | 0260-volume.js |
| encOffer | 17280 | 9 | — | 0260-volume.js |
| computeSurface | 17291 | 64 | — | 0260-volume.js |
| encD | 17378 | 1 | — | 0260-volume.js |
| encGrid | 17380 | 5 | — | 0260-volume.js |
| encParts | 17386 | 22 | — | 0260-volume.js |
| encEdge | 17410 | 14 | — | 0260-volume.js |
| nearSimples | 17425 | 12 | — | 0260-volume.js |
| nearSimple | 17437 | 1 | — | 0260-volume.js |
| shiftSq | 17439 | 1 | — | 0260-volume.js |
| encValues | 17441 | 1 | — | 0260-volume.js |
| encRound | 17443 | 39 | — | 0260-volume.js |
| encRect | 17484 | 33 | — | 0260-volume.js |
| encSum | 17519 | 28 | — | 0260-volume.js |
| encNumeric | 17549 | 6 | — | 0260-volume.js |
| encText | 17556 | 12 | — | 0260-volume.js |
| encExpr | 17570 | 13 | — | 0260-volume.js |
| encIntegral | 17585 | 20 | — | 0260-volume.js |
| encRegion | 17608 | 34 | — | 0260-volume.js |
| computeEnclosed | 17643 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17733 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17734 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17748 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17765 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17767 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17866 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17938 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17955 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17955 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17957 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17964 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17979 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17987 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17993 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18027 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18037 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18049 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18133 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18139 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18157 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18230 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18232 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18241 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18266 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18297 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18363 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18383 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18396 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18407 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18408 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18414 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18464 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18465 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18471 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18495 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18504 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18535 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18542 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18545 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18552 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18570 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18574 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18597 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18604 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18609 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18610 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18790 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18803 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18853 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18861 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18877 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18911 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18929 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18930 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18937 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18943 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18955 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18960 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18975 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18994 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19015 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19065 | 10 | — | 0290-3d-plot-1.js |
| labText | 19076 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19079 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19080 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19091 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19106 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19111 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19130 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19145 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19174 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19176 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19178 | 1 | — | 0290-3d-plot-1.js |
| digits | 19180 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19190 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19194 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19201 | 29 | — | 0290-3d-plot-1.js |
| digText | 19231 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19240 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19242 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19244 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19248 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19260 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19340 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19349 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19365 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19372 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19541 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19568 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19597 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19618 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19630 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19643 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19656 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19716 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19719 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19748 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19826 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19857 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19899 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19945 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19952 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19958 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19967 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19972 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19978 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19979 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19980 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19984 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19985 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19986 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19994 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20046 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20070 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20127 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20157 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20188 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20212 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20219 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20274 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20281 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20492 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20511 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20554 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20557 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20558 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20560 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20564 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20570 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20685 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20733 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20753 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20888 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20901 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20958 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21079 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21244 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21287 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21487 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21508 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21510 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21521 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21540 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21571 | 1 | — | 0310-3d-plot-3.js |
| pp | 21573 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21576 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21583 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21593 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21600 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21638 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21678 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21686 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21693 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21723 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21725 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21732 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21749 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21763 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21838 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21953 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22023 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22052 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22105 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22130 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22189 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22201 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22453 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22457 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23240 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23253 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23274 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23305 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23525 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23526 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23528 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23537 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23538 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23540 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23543 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23544 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23550 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23561 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23562 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23575 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23608 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23620 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23640 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23663 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23687 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23708 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23723 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23743 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23768 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23778 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23801 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23830 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24354 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24360 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24362 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24381 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24439 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24443 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24449 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24457 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24469 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24671 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24674 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24677 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24678 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24679 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24705 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24712 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24724 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24733 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24753 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24776 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24782 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24786 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24805 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24843 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24887 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24921 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24923 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24924 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24930 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24932 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24944 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24957 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24969 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24980 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24999 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25012 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25034 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25041 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25053 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25058 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25103 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25131 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25146 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25183 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25251 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25462 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25487 | 14 | — | 0380-user-definitions.js |
| noteNames | 25502 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25518 | 26 | — | 0380-user-definitions.js |
| renameDef | 25548 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25557 | 1 | — | 0380-user-definitions.js |
| openDefs | 25558 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25705 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25713 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25732 | 9 | — | 0390-exchange-rates.js |
| openRates | 25741 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25775 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25785 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25786 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25795 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25806 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25816 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25860 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25880 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25891 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25904 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25917 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25918 | 28 | — | 0400-history-search-selection.js |
| selKey | 25951 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25952 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25976 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26001 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26009 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26037 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26045 | 12 | — | 0400-history-search-selection.js |
| selMore | 26057 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26130 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26135 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26147 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26148 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26164 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26173 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26198 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26223 | 12 | — | 0410-memory-keys.js |
| showMemory | 26235 | 6 | — | 0410-memory-keys.js |
| memOp | 26247 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26264 | 3 | — | 0410-memory-keys.js |
| memAdd | 26267 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26317 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26334 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26344 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26350 | 5 | — | 0420-what-is-new.js |
| closeNews | 26357 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26358 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26403 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26426 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26427 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26430 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26441 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26443 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26472 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26482 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26487 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26496 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26546 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26548 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26564 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26573 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26582 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26600 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26622 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26640 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26649 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26666 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26669 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26675 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26684 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26694 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26705 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26728 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26749 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26750 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26764 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26770 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26776 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26791 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26895 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26902 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26930 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26936 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26945 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26952 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26961 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26966 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26971 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26972 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26973 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26982 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26987 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26998 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27005 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27029 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27032 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27049 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27080 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27087 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27090 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27093 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27097 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27108 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27127 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27342 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27360 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27362 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27370 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27373 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27382 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27389 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27396 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27424 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27425 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27429 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27441 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27455 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27517 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27550 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27639 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27652 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27685 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27748 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27750 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27786 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27793 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27795 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27796 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27798 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27798 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27799 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27801 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27803 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27804 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27807 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27811 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27811 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27813 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27814 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27815 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27817 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27819 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27832 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27838 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27841 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27842 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27846 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27907 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27917 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27927 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28030 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28105 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28155 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28228 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28268 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28273 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28279 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28337 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28344 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28346 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28366 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28367 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28368 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28370 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28373 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28374 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28420 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28435 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28439 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28445 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28451 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28497 | 1 | — | 0450-conversion.js |
| fuelFrom | 28498 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28501 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28520 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28522 | 5 | — | 0460-statistics-1.js |
| statNum | 28528 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28543 | 5 | — | 0460-statistics-1.js |
| statVal | 28552 | 4 | — | 0460-statistics-1.js |
| statPlain | 28564 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28575 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28587 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28599 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28612 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28619 | 4 | — | 0460-statistics-1.js |
| statMedian | 28629 | 1 | — | 0460-statistics-1.js |
| statSum | 28633 | 5 | — | 0460-statistics-1.js |
| statOne | 28639 | 17 | — | 0460-statistics-1.js |
| allSame | 28659 | 1 | — | 0460-statistics-1.js |
| statLine | 28662 | 17 | — | 0460-statistics-1.js |
| statR2 | 28681 | 10 | — | 0460-statistics-1.js |
| statModels | 28692 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28811 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28821 | 14 | — | 0460-statistics-1.js |
| slipKey | 28863 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28865 | 155 | — | 0460-statistics-1.js |
| importDecode | 29035 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29052 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29073 | 7 | — | 0460-statistics-1.js |
| importParse | 29081 | 33 | — | 0460-statistics-1.js |
| importFailText | 29114 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29125 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29140 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29215 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29239 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29245 | 2 | — | 0460-statistics-1.js |
| noteWord | 29249 | 1 | — | 0460-statistics-1.js |
| noteUses | 29251 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29265 | 662 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29932 | 9 | — | 0460-statistics-1.js |
| DISTS | 29942 | 7 | — | 0460-statistics-1.js |
| distCheck | 29951 | 7 | — | 0460-statistics-1.js |
| distPdf | 29959 | 14 | — | 0460-statistics-1.js |
| distMoments | 29994 | 7 | — | 0470-statistics-2.js |
| distRange | 30001 | 8 | — | 0470-statistics-2.js |
| distExpr | 30015 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30032 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30075 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30103 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30119 | 8 | — | 0470-statistics-2.js |
| tickNum | 30127 | 1 | — | 0470-statistics-2.js |
| binStep | 30131 | 10 | — | 0470-statistics-2.js |
| statPoly | 30142 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30163 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30165 | 1 | — | 0470-statistics-2.js |
| statsNow | 30171 | 1 | — | 0470-statistics-2.js |
| statsWith | 30178 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30190 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30213 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30227 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30964 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31329 | 1 | — | 0480-tools-1.js |
| toolMatches | 31330 | 6 | — | 0480-tools-1.js |
| toolTexts | 31341 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31354 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31363 | 4 | — | 0480-tools-1.js |
| toolMoment | 31372 | 1 | — | 0480-tools-1.js |
| toolCopy | 31373 | 1 | — | 0480-tools-1.js |
| toolKeep | 31374 | 1 | — | 0480-tools-1.js |
| toolMemo | 31376 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31377 | 1 | — | 0480-tools-1.js |
| itApi | 31378 | 8 | — | 0480-tools-1.js |
| loadCAD | 31387 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31393 | 4 | — | 0480-tools-1.js |
| cadApi | 31397 | 12 | — | 0480-tools-1.js |
| openCAD | 31409 | 4 | — | 0480-tools-1.js |
| pickCad | 31415 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31440 | 8 | — | 0480-tools-1.js |
| cadArrived | 31448 | 26 | — | 0480-tools-1.js |
| loadAR | 31475 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31478 | 4 | — | 0480-tools-1.js |
| arApi | 31484 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31491 | 3 | — | 0480-tools-1.js |
| loadTech | 31497 | 4 | — | 0480-tools-1.js |
| jsonOf | 31501 | 1 | — | 0480-tools-1.js |
| techApi | 31502 | 23 | — | 0480-tools-1.js |
| openTech | 31525 | 3 | — | 0480-tools-1.js |
| addToolLine | 31530 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31543 | 1 | — | 0480-tools-1.js |
| itKindOf | 31548 | 15 | — | 0480-tools-1.js |
| itWork | 31563 | 4 | — | 0480-tools-1.js |
| itPreview | 31568 | 8 | — | 0480-tools-1.js |
| itCommit | 31577 | 8 | — | 0480-tools-1.js |
| updateItBand | 31588 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31604 | 3 | — | 0480-tools-1.js |
| useTool | 31607 | 11 | — | 0480-tools-1.js |
| toolRow | 31618 | 5 | — | 0480-tools-1.js |
| openTools | 31623 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31666 | 2 | — | 0480-tools-1.js |
| PV | 31669 | 23 | — | 0480-tools-1.js |
| PHYS | 31694 | 144 | — | 0480-tools-1.js |
| sigDigits | 31839 | 8 | — | 0480-tools-1.js |
| sigRound | 31849 | 13 | — | 0480-tools-1.js |
| unitShow | 31863 | 1 | — | 0480-tools-1.js |
| supNum | 31864 | 1 | — | 0480-tools-1.js |
| unitDim | 31867 | 8 | — | 0480-tools-1.js |
| physValue | 31877 | 11 | — | 0480-tools-1.js |
| physParse | 31889 | 6 | — | 0480-tools-1.js |
| physSolve | 31896 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31936 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32135 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32136 | 1 | — | 0480-tools-1.js |
| prRng | 32139 | 5 | — | 0480-tools-1.js |
| prGcd | 32144 | 1 | — | 0480-tools-1.js |
| prQ | 32145 | 1 | — | 0480-tools-1.js |
| prQtext | 32146 | 1 | — | 0480-tools-1.js |
| prPoly | 32149 | 9 | — | 0480-tools-1.js |
| prMake | 32159 | 75 | — | 0480-tools-1.js |
| prSteps | 32235 | 1 | — | 0480-tools-1.js |
| prAsk | 32236 | 6 | — | 0480-tools-1.js |
| prAnswer | 32243 | 8 | — | 0480-tools-1.js |
| prParts | 32252 | 7 | — | 0480-tools-1.js |
| prJudge | 32260 | 23 | — | 0480-tools-1.js |
| prHint | 32284 | 11 | — | 0480-tools-1.js |
| prRedo | 32295 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32296 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32297 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32301 | 2 | — | 0480-tools-1.js |
| prIsIT | 32303 | 1 | — | 0480-tools-1.js |
| prSub | 32304 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32305 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32306 | 76 | — | 0480-tools-1.js |
| prAskIT | 32382 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32408 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32420 | 18 | — | 0480-tools-1.js |
| prHintIT | 32439 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32467 | 32 | — | 0480-tools-1.js |
| itGoName | 32615 | 6 | — | 0490-tools-2.js |
| itGo | 32621 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32626 | 23 | — | 0490-tools-2.js |
| openITIndex | 32649 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32663 | 13 | — | 0490-tools-2.js |
| prPrint | 32676 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32686 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32796 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32880 | 1 | — | 0490-tools-2.js |
| cardOf | 32889 | 1 | — | 0490-tools-2.js |
| levelName | 32890 | 1 | — | 0490-tools-2.js |
| openLearn | 32891 | 30 | — | 0490-tools-2.js |
| cardGraph | 32922 | 34 | — | 0490-tools-2.js |
| cardExample | 32959 | 18 | — | 0490-tools-2.js |
| cardSection | 32977 | 1 | — | 0490-tools-2.js |
| symLearned | 32994 | 1 | — | 0490-tools-2.js |
| symDictInto | 32995 | 26 | — | 0490-tools-2.js |
| symExample | 33023 | 5 | — | 0490-tools-2.js |
| symSlider | 33029 | 25 | — | 0490-tools-2.js |
| openSymCard | 33055 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33082 | 33 | — | 0490-tools-2.js |
| openCard | 33116 | 34 | — | 0490-tools-2.js |
| autoArgs | 33151 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33161 | 27 | — | 0490-tools-2.js |
| keyWhere | 33192 | 8 | — | 0490-tools-2.js |
| howShown | 33200 | 1 | — | 0490-tools-2.js |
| howGo | 33201 | 1 | — | 0490-tools-2.js |
| howRow | 33202 | 9 | — | 0490-tools-2.js |
| cardForLine | 33212 | 24 | — | 0490-tools-2.js |
| cardKeys | 33237 | 1 | — | 0490-tools-2.js |
| cardHow | 33242 | 7 | — | 0490-tools-2.js |
| lsE | 33250 | 1 | — | 0490-tools-2.js |
| lsS | 33251 | 1 | — | 0490-tools-2.js |
| lessonFill | 33262 | 10 | — | 0490-tools-2.js |
| prHow | 33273 | 1 | — | 0490-tools-2.js |
| unitSheet | 33276 | 10 | — | 0490-tools-2.js |
| newestLine | 33289 | 1 | — | 0490-tools-2.js |
| openToolId | 33290 | 1 | — | 0490-tools-2.js |
| open3dTry | 33291 | 7 | — | 0490-tools-2.js |
| needLine | 33298 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33299 | 36 | — | 0490-tools-2.js |
| openAppCard | 33335 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33354 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33359 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33367 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33379 | 8 | — | 0500-lists.js |
| openLists | 33387 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33397 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33456 | 2 | — | 0510-result-actions.js |
| copyActs | 33458 | 1 | — | 0510-result-actions.js |
| valueSheet | 33459 | 6 | — | 0510-result-actions.js |
| resultSheet | 33467 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33481 | 7 | — | 0510-result-actions.js |
| keepResult | 33493 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33660 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33862 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33899 | 10 | — | 0520-settings.js |
| fitBar | 33915 | 8 | — | 0520-settings.js |
| fitEntry | 33933 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33949 | 10 | — | 0520-settings.js |
| precisionSheet | 33960 | 14 | — | 0520-settings.js |
| cycle | 33974 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34000 | 5 | — | 0530-about.js |
| shareApp | 34006 | 6 | — | 0530-about.js |
| sendFeedback | 34014 | 9 | — | 0530-about.js |
| openAbout | 34023 | 51 | — | 0530-about.js |
| loadLicenses | 34075 | 10 | — | 0530-about.js |
| openLicenses | 34085 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34115 | 1 | — | 0540-pro.js |
| proPrompt | 34121 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34158 | 5 | — | 0540-pro.js |
| openTerms | 34166 | 1 | — | 0540-pro.js |
| cautionLine | 34172 | 4 | — | 0540-pro.js |
| joinSentences | 34177 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34182 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34194 | 1 | — | 0540-pro.js |
| PRO_LINE | 34196 | 24 | — | 0540-pro.js |
| PRO_INFO | 34221 | 32 | — | 0540-pro.js |
| proFeatures | 34257 | 7 | — | 0540-pro.js |
| proIco | 34287 | 6 | — | 0540-pro.js |
| freeFeatures | 34294 | 6 | — | 0540-pro.js |
| openPro | 34300 | 7 | — | 0540-pro.js |
| proStrip | 34311 | 18 | — | 0540-pro.js |
| fillPro | 34329 | 78 | — | 0540-pro.js |
| buyPro | 34407 | 4 | — | 0540-pro.js |
| restorePro | 34411 | 5 | — | 0540-pro.js |
| proChanged | 34417 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34433 | 30 | — | 0550-export.js |
| plainNumber | 34468 | 4 | — | 0550-export.js |
| clearHistImport | 34480 | 4 | histImport | 0550-export.js |
| importHistory | 34484 | 6 | histImport | 0550-export.js |
| csvContext | 34505 | 6 | — | 0550-export.js |
| readContext | 34511 | 13 | — | 0550-export.js |
| mapSnapshot | 34524 | 1 | — | 0550-export.js |
| fitFormOk | 34529 | 1 | — | 0550-export.js |
| histArith | 34535 | 28 | — | 0550-export.js |
| histValueOk | 34563 | 1 | — | 0550-export.js |
| histDec | 34571 | 1 | — | 0550-export.js |
| histKindCell | 34579 | 1 | — | 0550-export.js |
| histValueCell | 34586 | 1 | — | 0550-export.js |
| histSolFits | 34589 | 9 | — | 0550-export.js |
| histValueFits | 34601 | 21 | — | 0550-export.js |
| histToolFromFile | 34626 | 15 | — | 0550-export.js |
| histKeyExpr | 34642 | 1 | — | 0550-export.js |
| histFromComma | 34644 | 7 | — | 0550-export.js |
| histFromFile | 34655 | 6 | — | 0550-export.js |
| histExprFromFile | 34664 | 4 | — | 0550-export.js |
| histMinute | 34670 | 1 | — | 0550-export.js |
| histFileSame | 34683 | 23 | — | 0550-export.js |
| histAnswerKey | 34709 | 6 | — | 0550-export.js |
| histSameLine | 34718 | 2 | — | 0550-export.js |
| renumberRead | 34724 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34739 | 6 | — | 0550-export.js |
| parseHistoryFile | 34746 | 91 | — | 0550-export.js |
| histCsvKey | 34862 | 1 | — | 0550-export.js |
| readHistoryFile | 34871 | 85 | histPinned | 0550-export.js |
| historyFileText | 34960 | 1 | — | 0550-export.js |
| exportHistory | 34963 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34994 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34999 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35007 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35017 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35023 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35032 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35050 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35080 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35103 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35110 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35145 | 7 | — | 0570-back-pause.js |
| resetKeys | 35156 | 5 | — | 0570-back-pause.js |
| resetSheet | 35161 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35186 | 12 | — | 0570-back-pause.js |
| undoReady | 35200 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35204 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35206 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35209 | 6 | — | 0570-back-pause.js |
| resetAll | 35215 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35245 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35251 | 14 | — | 0570-back-pause.js |
| putBackLater | 35267 | 7 | — | 0570-back-pause.js |
| resetUndo | 35274 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35335 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35344 | 4 | — | 0570-back-pause.js |
| plainObj | 35348 | 1 | — | 0570-back-pause.js |
| keptInner | 35350 | 1 | — | 0570-back-pause.js |
| nameOk | 35352 | 1 | — | 0570-back-pause.js |
| textOk | 35353 | 1 | — | 0570-back-pause.js |
| defVarOk | 35354 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35355 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35358 | 2 | — | 0570-back-pause.js |
| backupValue | 35361 | 53 | — | 0570-back-pause.js |
| backupCheck | 35417 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35466 | 4 | — | 0570-back-pause.js |
| utf8Size | 35491 | 10 | — | 0570-back-pause.js |
| megabytes | 35501 | 1 | — | 0570-back-pause.js |
| groupedInt | 35502 | 1 | — | 0570-back-pause.js |
| backupOver | 35504 | 35 | — | 0570-back-pause.js |
| backupData | 35540 | 23 | — | 0570-back-pause.js |
| backupExport | 35563 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35600 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35614 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35632 | 13 | — | 0570-back-pause.js |
| backupArrived | 35646 | 7 | — | 0570-back-pause.js |
| backupSheet | 35654 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35684 | 12 | — | 0570-back-pause.js |
| backupApply | 35696 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35744 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35745 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35778 | 3 | — | 0580-boot.js |
| activeSkin | 35781 | 1 | — | 0580-boot.js |
| skinFace | 35783 | 6 | — | 0580-boot.js |
| openSettingAt | 35790 | 8 | — | 0580-boot.js |
| openThemes | 35799 | 5 | — | 0580-boot.js |
| closeSkinTip | 35809 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35810 | 21 | skinTip | 0580-boot.js |
| tellBars | 35834 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35844 | 7 | — | 0580-boot.js |
| addKeyHint | 35852 | 4 | — | 0580-boot.js |
| syncKeyHints | 35856 | 6 | — | 0580-boot.js |
| fitKeyHints | 35864 | 13 | — | 0580-boot.js |
| applyTheme | 35878 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35909 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35933 | 20 | — | 0580-boot.js |
| chooseLanguage | 35956 | 5 | — | 0580-boot.js |
| langAutoLabel | 35962 | 5 | — | 0580-boot.js |
| langAutoNote | 35967 | 1 | — | 0580-boot.js |
| setLanguage | 35968 | 25 | — | 0580-boot.js |
| boot | 36017 | 28 | — | 0580-boot.js |
| startupMark | 36050 | 8 | — | 0580-boot.js |
| startEngine | 36058 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
