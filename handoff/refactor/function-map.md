# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,101、ページの関数の一番上の関数 1,575、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22432 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30202 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29244 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23805 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22176 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5065 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27104 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25226 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15996 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33660 | 202 | settings | 0520-settings.js |
| openPlot | 13157 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21262 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24444 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31934 | 193 | tools | 0480-tools-1.js |
| openWhole | 8679 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18582 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20256 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19347 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16219 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21054 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30939 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28845 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10948 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25533 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31692 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16784 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15741 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15496 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13834 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20728 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11110 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1527 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2517 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27337 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1399 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10412 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1534 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2023 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2258 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25706 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7832 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2482 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25834 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29118 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1531 | 45 | 2 | keepLine, releaseKept |
| histSel | 1507 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1536 | 7 | 2 | liveCell, liveCellOff |
| page | 1818 | 7 | 2 | setPage, settingsChanged |
| sugData | 12014 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35729 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1507 | 4 | 2 | closeNews, showNews |
| memory | 1509 | 4 | 2 | memAdd, memOp |
| fromBand | 1537 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5042 | 3 | 2 | commit, commitWork |
| stopping | 5042 | 3 | 2 | commit, commitWork |
| skinTip | 35794 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1507 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1536 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1607 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 725 | 1 | 2 | openSettings, saveSettings |
| livePending | 1535 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5042 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11474 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12014 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34476 | 1 | 2 | clearHistImport, importHistory |
| S | 693 | 79 | 1 | openSettings |
| NF | 764 | 46 | 1 | applyNumFmt |
| commaMode | 764 | 36 | 1 | applyNumFmt |
| engineReady | 3085 | 11 | 1 | startEngine |
| ansNos | 1416 | 8 | 1 | setAnsNos |
| PRO | 986 | 6 | 1 | proChanged |
| keysFolded | 2067 | 6 | 1 | foldKeys |
| dualKeys | 2023 | 5 | 1 | applyDualKeys |
| histTouching | 1550 | 4 | 1 | histTouchEnd |
| rpnKeys | 1976 | 4 | 1 | buildKeypad |
| digitsSeen | 26549 | 4 | 1 | digitsMark |
| histReveal | 1540 | 3 | 1 | revealHistLine |
| pinch | 1667 | 3 | 1 | bindPinch |
| engineName | 33989 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1535 | 2 | 1 | showPreview |
| progEl | 2195 | 2 | 1 | progBand |
| previewTimer | 3085 | 2 | 1 | exprChanged |
| busyTimer | 5042 | 2 | 1 | commitWork |
| flashTimer | 5336 | 2 | 1 | flashRecorded |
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
| inputNotes | 3251 | 80 | — | 0090-elements-2.js |
| withNotes | 3332 | 10 | — | 0090-elements-2.js |
| previewFor | 3344 | 25 | — | 0090-elements-2.js |
| runPreview | 3369 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3406 | 16 | — | 0090-elements-2.js |
| shownText | 3423 | 6 | — | 0090-elements-2.js |
| displayResult | 3429 | 6 | — | 0090-elements-2.js |
| copyResultText | 3437 | 5 | — | 0090-elements-2.js |
| latexOf | 3445 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3479 | 20 | — | 0090-elements-2.js |
| ungroupText | 3501 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3507 | 4 | — | 0090-elements-2.js |
| resultText | 3511 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3522 | 40 | — | 0090-elements-2.js |
| supText | 3575 | 1 | — | 0090-elements-2.js |
| topApprox | 3577 | 13 | — | 0090-elements-2.js |
| resultLines | 3591 | 7 | — | 0090-elements-2.js |
| hasUnits | 3599 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3604 | 7 | — | 0090-elements-2.js |
| numberNodes | 3614 | 41 | — | 0090-elements-2.js |
| plainInto | 3656 | 13 | — | 0090-elements-2.js |
| groupText | 3675 | 14 | — | 0090-elements-2.js |
| mathWords | 3693 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3757 | 8 | — | 0090-elements-2.js |
| mjLoad | 3771 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3791 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3828 | 7 | — | 0090-elements-2.js |
| showResult | 3835 | 20 | — | 0090-elements-2.js |
| fitLines | 3857 | 27 | — | 0090-elements-2.js |
| mathResult | 3890 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4030 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4031 | 6 | — | 0090-elements-2.js |
| endsOpen | 4038 | 1 | — | 0090-elements-2.js |
| localMessage | 4039 | 13 | — | 0090-elements-2.js |
| sayable | 4060 | 1 | — | 0090-elements-2.js |
| POLE | 4061 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4062 | 1 | — | 0090-elements-2.js |
| typedCall | 4064 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4075 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4088 | 1 | — | 0100-giac-1.js |
| casKind | 4089 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4108 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4120 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4130 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4140 | 10 | — | 0100-giac-1.js |
| casHint | 4151 | 13 | — | 0100-giac-1.js |
| casLoad | 4167 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4171 | 9 | — | 0100-giac-1.js |
| casFailText | 4182 | 1 | — | 0100-giac-1.js |
| casPlain | 4189 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4190 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4195 | 6 | — | 0100-giac-1.js |
| casSame | 4203 | 5 | — | 0100-giac-1.js |
| casNum | 4224 | 6 | — | 0100-giac-1.js |
| casClose | 4232 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4237 | 1 | — | 0100-giac-1.js |
| listOf | 4238 | 1 | — | 0100-giac-1.js |
| casCheck | 4239 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4347 | 5 | — | 0100-giac-1.js |
| casDefinite | 4357 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4409 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4441 | 23 | — | 0100-giac-1.js |
| topSplit | 4465 | 9 | — | 0100-giac-1.js |
| casAngled | 4480 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4486 | 12 | — | 0100-giac-1.js |
| casTry | 4498 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4633 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4652 | 65 | — | 0100-giac-1.js |
| topArgs | 4718 | 10 | — | 0100-giac-1.js |
| engineForm | 4732 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4733 | 77 | — | 0100-giac-1.js |
| exactAgain | 4821 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4832 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4869 | 15 | — | 0100-giac-1.js |
| quantityName | 4884 | 1 | — | 0100-giac-1.js |
| dimText | 4886 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4898 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4903 | 25 | — | 0100-giac-1.js |
| showPreview | 4936 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4948 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4949 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4950 | 36 | — | 0100-giac-1.js |
| inchHint | 4989 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5000 | 1 | — | 0100-giac-1.js |
| symbolNote | 5003 | 20 | — | 0100-giac-1.js |
| inchNote | 5023 | 11 | — | 0100-giac-1.js |
| cutMessage | 5035 | 6 | — | 0100-giac-1.js |
| commit | 5053 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5065 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5330 | 1 | — | 0100-giac-1.js |
| keptStale | 5331 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5333 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5337 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5344 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5388 | 19 | — | 0100-giac-1.js |
| releaseKept | 5409 | 31 | kept | 0100-giac-1.js |
| keptCut | 5445 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5493 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5516 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5526 | 16 | — | 0100-giac-1.js |
| definitionMade | 5542 | 27 | — | 0100-giac-1.js |
| setInput | 5569 | 8 | — | 0100-giac-1.js |
| hasAns | 5583 | 1 | — | 0110-giac-2.js |
| ansResolved | 5584 | 13 | — | 0110-giac-2.js |
| ansAgain | 5602 | 22 | ansLater | 0110-giac-2.js |
| announce | 5647 | 7 | — | 0110-giac-2.js |
| formBoxes | 5680 | 1 | — | 0110-giac-2.js |
| cfRow | 5682 | 1 | — | 0110-giac-2.js |
| cfCol | 5683 | 1 | — | 0110-giac-2.js |
| cfOp | 5684 | 1 | — | 0110-giac-2.js |
| cfBig | 5685 | 1 | — | 0110-giac-2.js |
| cfT | 5686 | 1 | — | 0110-giac-2.js |
| cfLbl | 5687 | 1 | — | 0110-giac-2.js |
| textWidth | 5787 | 1 | — | 0110-giac-2.js |
| cfTeX | 5789 | 1 | — | 0110-giac-2.js |
| renderTeX | 5790 | 4 | — | 0110-giac-2.js |
| scanBox | 5798 | 11 | — | 0110-giac-2.js |
| boxText | 5810 | 5 | — | 0110-giac-2.js |
| isName | 5815 | 1 | — | 0110-giac-2.js |
| asUnknown | 5818 | 5 | — | 0110-giac-2.js |
| formUnknown | 5826 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5828 | 9 | — | 0110-giac-2.js |
| formVar | 5838 | 5 | — | 0110-giac-2.js |
| formValue | 5843 | 10 | — | 0110-giac-2.js |
| eqNames | 5854 | 4 | — | 0110-giac-2.js |
| countEq | 5858 | 1 | — | 0110-giac-2.js |
| formProblems | 5860 | 36 | — | 0110-giac-2.js |
| formMissing | 5897 | 9 | — | 0110-giac-2.js |
| openForm | 5907 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6028 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6090 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6114 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6164 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6168 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6203 | 7 | — | 0110-giac-2.js |
| showCellPos | 6210 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6215 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6243 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6253 | 1 | — | 0110-giac-2.js |
| buildEquations | 6254 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6288 | 2 | — | 0110-giac-2.js |
| removeEquation | 6290 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6301 | 6 | — | 0110-giac-2.js |
| eqSide | 6308 | 5 | — | 0110-giac-2.js |
| solveExpr | 6313 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6327 | 4 | — | 0110-giac-2.js |
| closeForm | 6331 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6343 | 4 | — | 0110-giac-2.js |
| focusBox | 6350 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6359 | 11 | — | 0110-giac-2.js |
| formEnter | 6373 | 17 | — | 0110-giac-2.js |
| formChanged | 6390 | 63 | — | 0110-giac-2.js |
| revealResult | 6457 | 14 | — | 0110-giac-2.js |
| formInsert | 6472 | 17 | — | 0110-giac-2.js |
| formCalculate | 6489 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6522 | 8 | — | 0110-giac-2.js |
| formRestore | 6530 | 8 | — | 0110-giac-2.js |
| formRemember | 6539 | 19 | — | 0110-giac-2.js |
| keepDraft | 6561 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6566 | 5 | — | 0110-giac-2.js |
| formStep | 6572 | 14 | — | 0110-giac-2.js |
| formClear | 6586 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6597 | 23 | — | 0110-giac-2.js |
| matrixCells | 6621 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6631 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6644 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6661 | 11 | — | 0110-giac-2.js |
| pasteValue | 6674 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6682 | 10 | — | 0110-giac-2.js |
| pastedValues | 6693 | 12 | — | 0110-giac-2.js |
| pasteText | 6707 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6713 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6780 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6789 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6818 | 27 | — | 0110-giac-2.js |
| parseBlock | 6845 | 17 | — | 0110-giac-2.js |
| formPaste | 6862 | 42 | — | 0110-giac-2.js |
| splitTop | 6906 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6917 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6960 | 8 | — | 0110-giac-2.js |
| hasX | 6974 | 1 | — | 0110-giac-2.js |
| hasVar | 6975 | 1 | — | 0110-giac-2.js |
| r6 | 6976 | 1 | — | 0110-giac-2.js |
| eqVars | 6977 | 4 | — | 0110-giac-2.js |
| formGraphable | 6981 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7001 | 11 | — | 0110-giac-2.js |
| around | 7012 | 1 | — | 0110-giac-2.js |
| pairText | 7013 | 1 | — | 0110-giac-2.js |
| formGraph | 7014 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7098 | 11 | — | 0120-giac-3.js |
| plotSystem | 7110 | 15 | — | 0120-giac-3.js |
| matrixRows | 7136 | 15 | — | 0120-giac-3.js |
| graphRoute | 7151 | 32 | — | 0120-giac-3.js |
| graphOf | 7183 | 23 | — | 0120-giac-3.js |
| graphLabel | 7207 | 2 | — | 0120-giac-3.js |
| plottable | 7214 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7223 | 1 | — | 0120-giac-3.js |
| beforeClose | 7225 | 4 | — | 0120-giac-3.js |
| selectBox | 7231 | 17 | — | 0120-giac-3.js |
| firstPart | 7250 | 5 | — | 0120-giac-3.js |
| referenceParts | 7268 | 1 | — | 0120-giac-3.js |
| referenceText | 7269 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7270 | 1 | — | 0120-giac-3.js |
| lineRefs | 7272 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7273 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7295 | 16 | — | 0120-giac-3.js |
| rowValue | 7316 | 7 | — | 0120-giac-3.js |
| insertText | 7326 | 7 | — | 0120-giac-3.js |
| wrapValue | 7333 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7347 | 7 | — | 0120-giac-3.js |
| roundHowText | 7355 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7361 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7386 | 4 | — | 0120-giac-3.js |
| halfUlp | 7391 | 5 | — | 0120-giac-3.js |
| keptValue | 7403 | 7 | — | 0120-giac-3.js |
| applyUnc | 7412 | 10 | — | 0120-giac-3.js |
| settlePM | 7426 | 1 | — | 0120-giac-3.js |
| settleUnc | 7431 | 21 | — | 0120-giac-3.js |
| pmRight | 7470 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7471 | 1 | — | 0120-giac-3.js |
| lossKind | 7472 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7487 | 1 | — | 0120-giac-3.js |
| lossFound | 7490 | 17 | — | 0120-giac-3.js |
| settleLoss | 7509 | 31 | — | 0120-giac-3.js |
| lossPreview | 7542 | 6 | — | 0120-giac-3.js |
| decParts | 7550 | 6 | — | 0120-giac-3.js |
| sigDigits | 7557 | 1 | — | 0120-giac-3.js |
| roundSig | 7559 | 12 | — | 0120-giac-3.js |
| decAgree | 7572 | 7 | — | 0120-giac-3.js |
| curPrecision | 7580 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7584 | 1 | — | 0120-giac-3.js |
| ansBack | 7600 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7619 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7622 | 1 | — | 0120-giac-3.js |
| bigTried | 7623 | 1 | — | 0120-giac-3.js |
| hpGet | 7624 | 1 | — | 0120-giac-3.js |
| selUnc | 7628 | 5 | — | 0120-giac-3.js |
| lineUsable | 7634 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7636 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7640 | 5 | — | 0120-giac-3.js |
| refApprox | 7646 | 10 | — | 0120-giac-3.js |
| refineRefs | 7660 | 30 | — | 0120-giac-3.js |
| lineAgain | 7695 | 1 | — | 0120-giac-3.js |
| bigExact | 7696 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7738 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7750 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7756 | 4 | — | 0120-giac-3.js |
| insertResult | 7761 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7799 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7808 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7810 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7816 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7817 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7825 | 1 | — | 0120-giac-3.js |
| renderHistory | 7833 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7872 | 4 | — | 0120-giac-3.js |
| drawOlder | 7876 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7891 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7895 | 12 | — | 0120-giac-3.js |
| historyItem | 7908 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7971 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7997 | 16 | — | 0120-giac-3.js |
| oneItems | 8019 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8020 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8021 | 11 | — | 0120-giac-3.js |
| oneLines | 8032 | 14 | — | 0120-giac-3.js |
| edgeFade | 8048 | 6 | — | 0120-giac-3.js |
| fadeSel | 8058 | 1 | — | 0120-giac-3.js |
| fadesIn | 8059 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8072 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8081 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8107 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8158 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8159 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8167 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8201 | 89 | — | 0120-giac-3.js |
| functionOfX | 8293 | 8 | — | 0120-giac-3.js |
| outerParens | 8302 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8321 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8380 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8390 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8400 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8413 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8417 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8429 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8440 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8443 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8463 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8469 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8470 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8477 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8504 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8524 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8637 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8679 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8868 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8933 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8965 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8985 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10097 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10109 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10132 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10135 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10139 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10156 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10157 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10169 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10180 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10242 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10281 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10396 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10438 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10445 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10446 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10459 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10460 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10461 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10467 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10493 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10501 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10567 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10609 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10618 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10627 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10636 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10646 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10660 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10676 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10681 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10693 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10694 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10695 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10697 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10700 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10707 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10719 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10720 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10722 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10731 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10734 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10745 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10746 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10763 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10778 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10779 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10781 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10828 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10846 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10854 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10875 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10876 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10887 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10900 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10934 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10948 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11102 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11111 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11129 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11138 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11159 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11165 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11186 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11192 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11202 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11217 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11249 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11254 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11293 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11315 | 17 | — | 0150-a-line-of-the.js |
| panel | 11334 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11379 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11446 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11454 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11475 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11480 | 14 | — | 0160-examples.js |
| runStarter | 11494 | 6 | nextOpts | 0160-examples.js |
| useExample | 11644 | 5 | — | 0160-examples.js |
| openExamples | 11649 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11683 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11718 | 7 | — | 0170-catalogs.js |
| catName | 11762 | 1 | — | 0170-catalogs.js |
| openCatalog | 11881 | 73 | — | 0170-catalogs.js |
| catalogRow | 11954 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11987 | 11 | — | 0170-catalogs.js |
| useItem | 11998 | 5 | — | 0170-catalogs.js |
| unitText | 12040 | 5 | — | 0170-catalogs.js |
| loadSugData | 12045 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12052 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12080 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12096 | 15 | — | 0170-catalogs.js |
| unitsIn | 12113 | 14 | — | 0170-catalogs.js |
| unitNote | 12127 | 1 | — | 0170-catalogs.js |
| conversionChips | 12129 | 13 | — | 0170-catalogs.js |
| nameChips | 12144 | 40 | — | 0170-catalogs.js |
| unitCategory | 12185 | 4 | — | 0170-catalogs.js |
| showSuggest | 12189 | 11 | — | 0170-catalogs.js |
| applySuggest | 12201 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12222 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12264 | 62 | — | 0170-catalogs.js |
| argContext | 12331 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12349 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12385 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12413 | 1 | — | 0180-plot.js |
| topParts | 12415 | 12 | — | 0180-plot.js |
| topEquals | 12428 | 9 | — | 0180-plot.js |
| lineItems | 12440 | 28 | — | 0180-plot.js |
| equal2dKey | 12472 | 1 | — | 0180-plot.js |
| equal2dFor | 12473 | 9 | — | 0180-plot.js |
| plotItems | 12482 | 7 | — | 0180-plot.js |
| itemDefines | 12492 | 1 | — | 0180-plot.js |
| boxKind | 12506 | 1 | — | 0180-plot.js |
| tRange | 12508 | 1 | — | 0180-plot.js |
| sampleCurve | 12510 | 27 | — | 0180-plot.js |
| marchCells | 12539 | 48 | — | 0180-plot.js |
| gridAxis | 12587 | 1 | — | 0180-plot.js |
| computeImplicit | 12589 | 50 | — | 0180-plot.js |
| implicitWindow | 12640 | 8 | — | 0180-plot.js |
| shownExpr | 12651 | 1 | — | 0180-plot.js |
| setItems | 12652 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12692 | 1 | — | 0190-sliders.js |
| sliderLetters | 12694 | 13 | — | 0190-sliders.js |
| withSliders | 12708 | 4 | — | 0190-sliders.js |
| sliderOf | 12715 | 9 | — | 0190-sliders.js |
| sliderSet | 12724 | 5 | — | 0190-sliders.js |
| sliderNum | 12730 | 5 | — | 0190-sliders.js |
| sliderValues | 12735 | 5 | — | 0190-sliders.js |
| sliderShown | 12740 | 1 | — | 0190-sliders.js |
| sliderBox | 12743 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12869 | 22 | — | 0190-sliders.js |
| sliderGif | 12893 | 39 | — | 0190-sliders.js |
| frameWithBand | 12933 | 12 | — | 0190-sliders.js |
| closedCurve | 12947 | 6 | — | 0190-sliders.js |
| selfCrossings | 12959 | 35 | — | 0190-sliders.js |
| crossesItself | 12994 | 38 | — | 0190-sliders.js |
| overlapShare | 13035 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13071 | 1 | — | 0190-sliders.js |
| curveValue | 13072 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13086 | 23 | — | 0190-sliders.js |
| computeCurves | 13109 | 9 | — | 0190-sliders.js |
| curvesBox | 13119 | 8 | — | 0190-sliders.js |
| drawCurves | 13127 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13147 | 10 | — | 0190-sliders.js |
| openPlot | 13157 | 197 | — | 0190-sliders.js |
| openPlotWith | 13362 | 30 | — | 0190-sliders.js |
| askEngine | 13398 | 4 | — | 0190-sliders.js |
| numValue | 13406 | 4 | — | 0190-sliders.js |
| exactText | 13411 | 4 | — | 0190-sliders.js |
| applyPending | 13416 | 45 | — | 0190-sliders.js |
| compute | 13461 | 92 | — | 0190-sliders.js |
| autoView | 13553 | 50 | — | 0190-sliders.js |
| ctlRoom | 13604 | 4 | — | 0190-sliders.js |
| withoutRoom | 13609 | 5 | — | 0190-sliders.js |
| gifRoom | 13615 | 5 | — | 0190-sliders.js |
| niceStep | 13620 | 6 | — | 0190-sliders.js |
| engineNum | 13627 | 3 | — | 0190-sliders.js |
| fmt | 13631 | 7 | — | 0190-sliders.js |
| gridValues | 13640 | 8 | — | 0190-sliders.js |
| viewOk | 13649 | 4 | — | 0190-sliders.js |
| draw | 13653 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13764 | 27 | — | 0190-sliders.js |
| shortValue | 13793 | 10 | — | 0190-sliders.js |
| zoom | 13803 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13834 | 134 | — | 0190-sliders.js |
| showPoint | 13968 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13994 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14043 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14044 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14049 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14065 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14069 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14070 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14085 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14112 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14122 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14143 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14195 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14199 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14200 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14202 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14211 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14222 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14233 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14244 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14268 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14281 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14302 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14309 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14316 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14335 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14353 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14355 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14368 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14395 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14397 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14402 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14415 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14423 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14425 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14444 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14467 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14473 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14480 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14499 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14525 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14537 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14550 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14557 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14558 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14560 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14561 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14567 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14584 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14611 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14679 | 56 | — | 0230-area.js |
| syncAreaBox | 14736 | 8 | — | 0230-area.js |
| setAreaOpen | 14746 | 11 | — | 0230-area.js |
| revToggled | 14759 | 11 | — | 0230-area.js |
| revFailed | 14778 | 6 | — | 0230-area.js |
| revLit | 14784 | 1 | — | 0230-area.js |
| revTo3d | 14785 | 25 | — | 0230-area.js |
| revHint | 14812 | 13 | — | 0230-area.js |
| revReady | 14827 | 7 | — | 0230-area.js |
| buildShapes | 14838 | 27 | — | 0230-area.js |
| buildShapes2d | 14865 | 1 | — | 0230-area.js |
| drawShape2d | 14868 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14879 | 19 | — | 0230-area.js |
| areaG | 14898 | 1 | — | 0230-area.js |
| areaTyped | 14902 | 1 | — | 0230-area.js |
| areaPairChanged | 14903 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14970 | 16 | — | 0230-area.js |
| findCrossings | 14988 | 32 | — | 0230-area.js |
| niceNumber | 15022 | 14 | — | 0230-area.js |
| short | 15036 | 1 | — | 0230-area.js |
| numberPart | 15038 | 4 | — | 0230-area.js |
| splitRoots | 15043 | 8 | — | 0230-area.js |
| computeArea | 15054 | 10 | — | 0230-area.js |
| areaKey | 15065 | 4 | — | 0230-area.js |
| showAreaMode | 15069 | 7 | — | 0230-area.js |
| setAreaMode | 15076 | 11 | — | 0230-area.js |
| revealArea | 15088 | 9 | — | 0230-area.js |
| computeAreaOnly | 15098 | 72 | — | 0230-area.js |
| numberPartVec | 15170 | 1 | — | 0230-area.js |
| seriesY | 15173 | 11 | — | 0230-area.js |
| drawArea | 15184 | 88 | — | 0230-area.js |
| fmtK | 15273 | 5 | — | 0230-area.js |
| revState | 15279 | 4 | — | 0230-area.js |
| revUndoable | 15283 | 12 | — | 0230-area.js |
| revRestore | 15295 | 7 | — | 0230-area.js |
| revOpen | 15303 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15322 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15323 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15325 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15330 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15340 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15343 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15356 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15390 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15397 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15405 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15425 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15435 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15439 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15494 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15496 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15634 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15661 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15741 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15885 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15917 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15930 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15946 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15947 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15949 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15961 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15974 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15981 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15985 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15996 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16202 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16219 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16385 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16403 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16406 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16430 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16450 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16457 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16482 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16495 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16561 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16675 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16710 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16723 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16753 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16775 | 1 | — | 0260-volume.js |
| shapeTo3d | 16777 | 7 | — | 0260-volume.js |
| buildVolume3d | 16784 | 143 | — | 0260-volume.js |
| volumeAuto | 16929 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16941 | 6 | — | 0260-volume.js |
| drawSphere | 16949 | 25 | — | 0260-volume.js |
| clearVolume | 16975 | 8 | — | 0260-volume.js |
| setVolumeShade | 16985 | 15 | — | 0260-volume.js |
| solidNow | 17008 | 7 | — | 0260-volume.js |
| showSolidValues | 17015 | 17 | — | 0260-volume.js |
| solidRefresh | 17033 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17038 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17045 | 30 | — | 0260-volume.js |
| volumeSetup | 17076 | 10 | — | 0260-volume.js |
| realRegion | 17096 | 9 | — | 0260-volume.js |
| findRealRegion | 17105 | 58 | — | 0260-volume.js |
| signChanges | 17164 | 9 | — | 0260-volume.js |
| polar | 17173 | 1 | — | 0260-volume.js |
| regionExpr | 17176 | 6 | — | 0260-volume.js |
| regionNumeric | 17184 | 10 | — | 0260-volume.js |
| regionDigits | 17195 | 1 | — | 0260-volume.js |
| regionExact | 17201 | 1 | — | 0260-volume.js |
| regionIntegral | 17204 | 9 | — | 0260-volume.js |
| aboutValue | 17214 | 1 | — | 0260-volume.js |
| computeVolume | 17217 | 32 | — | 0260-volume.js |
| encOffer | 17252 | 9 | — | 0260-volume.js |
| computeSurface | 17263 | 64 | — | 0260-volume.js |
| encD | 17350 | 1 | — | 0260-volume.js |
| encGrid | 17352 | 5 | — | 0260-volume.js |
| encParts | 17358 | 22 | — | 0260-volume.js |
| encEdge | 17382 | 14 | — | 0260-volume.js |
| nearSimples | 17397 | 12 | — | 0260-volume.js |
| nearSimple | 17409 | 1 | — | 0260-volume.js |
| shiftSq | 17411 | 1 | — | 0260-volume.js |
| encValues | 17413 | 1 | — | 0260-volume.js |
| encRound | 17415 | 39 | — | 0260-volume.js |
| encRect | 17456 | 33 | — | 0260-volume.js |
| encSum | 17491 | 28 | — | 0260-volume.js |
| encNumeric | 17521 | 6 | — | 0260-volume.js |
| encText | 17528 | 12 | — | 0260-volume.js |
| encExpr | 17542 | 13 | — | 0260-volume.js |
| encIntegral | 17557 | 20 | — | 0260-volume.js |
| encRegion | 17580 | 34 | — | 0260-volume.js |
| computeEnclosed | 17615 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17705 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17706 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17720 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17737 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17739 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17838 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17910 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17927 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17927 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17929 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17936 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17951 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17959 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17965 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17999 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18009 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18021 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18105 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18111 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18129 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18202 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18204 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18213 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18238 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18269 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18335 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18355 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18368 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18379 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18380 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18386 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18436 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18437 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18443 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18467 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18476 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18507 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18514 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18517 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18524 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18542 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18546 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18569 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18576 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18581 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18582 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18765 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18778 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18828 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18836 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18852 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18886 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18904 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18905 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18912 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18918 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18930 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18935 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18950 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18969 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18990 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19040 | 10 | — | 0290-3d-plot-1.js |
| labText | 19051 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19054 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19055 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19066 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19081 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19086 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19105 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19120 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19149 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19151 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19153 | 1 | — | 0290-3d-plot-1.js |
| digits | 19155 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19165 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19169 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19176 | 29 | — | 0290-3d-plot-1.js |
| digText | 19206 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19215 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19217 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19219 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19223 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19235 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19315 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19324 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19340 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19347 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19516 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19543 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19572 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19593 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19605 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19618 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19631 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19691 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19694 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19723 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19801 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19832 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19874 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19920 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19927 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19933 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19942 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19947 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19953 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19954 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19955 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19959 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19960 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19961 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19969 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20021 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20045 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20102 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20132 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20163 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20187 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20194 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20249 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20256 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20467 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20486 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20529 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20532 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20533 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20535 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20539 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20545 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20660 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20708 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20728 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20863 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20876 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20933 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21054 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21219 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21262 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21462 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21483 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21485 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21496 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21515 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21546 | 1 | — | 0310-3d-plot-3.js |
| pp | 21548 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21551 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21558 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21568 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21575 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21613 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21653 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21661 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21668 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21698 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21700 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21707 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21724 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21738 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21813 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21928 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21998 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22027 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22080 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22105 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22164 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22176 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22428 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22432 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23215 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23228 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23249 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23280 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23500 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23501 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23503 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23512 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23513 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23515 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23518 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23519 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23525 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23536 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23537 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23550 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23583 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23595 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23615 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23638 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23662 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23683 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23698 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23718 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23743 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23753 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23776 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23805 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24329 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24335 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24337 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24356 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24414 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24418 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24424 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24432 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24444 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24646 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24649 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24652 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24653 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24654 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24680 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24687 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24699 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24708 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24728 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24751 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24757 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24761 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24780 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24818 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24862 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24896 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24898 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24899 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24905 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24907 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24919 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24932 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24944 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24955 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24974 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24987 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25009 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25016 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25028 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25033 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25078 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25106 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25121 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25158 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25226 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25437 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25462 | 14 | — | 0380-user-definitions.js |
| noteNames | 25477 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25493 | 26 | — | 0380-user-definitions.js |
| renameDef | 25523 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25532 | 1 | — | 0380-user-definitions.js |
| openDefs | 25533 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25680 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25688 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25707 | 9 | — | 0390-exchange-rates.js |
| openRates | 25716 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25750 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25760 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25761 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25770 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25781 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25791 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25835 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25856 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25868 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25881 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25894 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25895 | 28 | — | 0400-history-search-selection.js |
| selKey | 25928 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25929 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25953 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25978 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25986 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26014 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26022 | 12 | — | 0400-history-search-selection.js |
| selMore | 26034 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26107 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26112 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26124 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26125 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26141 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26150 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26175 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26200 | 12 | — | 0410-memory-keys.js |
| showMemory | 26212 | 6 | — | 0410-memory-keys.js |
| memOp | 26224 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26241 | 3 | — | 0410-memory-keys.js |
| memAdd | 26244 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26294 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26311 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26321 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26327 | 5 | — | 0420-what-is-new.js |
| closeNews | 26334 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26335 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26380 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26403 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26404 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26407 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26418 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26420 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26449 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26459 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26464 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26473 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26523 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26525 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26541 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26550 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26559 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26577 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26599 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26617 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26626 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26643 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26646 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26652 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26661 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26671 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26682 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26705 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26726 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26727 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26741 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26747 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26753 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26768 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26872 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26879 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26907 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26913 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26922 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26929 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26938 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26943 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26948 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26949 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26950 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26959 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26964 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26975 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26982 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27006 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27009 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27026 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27057 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27064 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27067 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27070 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27074 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27085 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27104 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27322 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27340 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27342 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27350 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27353 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27362 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27369 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27376 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27404 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27405 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27409 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27421 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27435 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27497 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27530 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27619 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27632 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27665 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27728 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27730 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27766 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27773 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27775 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27776 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27778 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27778 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27779 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27781 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27783 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27784 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27787 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27791 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27791 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27793 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27794 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27795 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27797 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27799 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27812 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27818 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27821 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27822 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27826 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27887 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27897 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27907 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28010 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28085 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28135 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28208 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28248 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28253 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28259 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28317 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28324 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28326 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28346 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28347 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28348 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28350 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28353 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28354 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28400 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28415 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28419 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28425 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28431 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28477 | 1 | — | 0450-conversion.js |
| fuelFrom | 28478 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28481 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28500 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28502 | 5 | — | 0460-statistics-1.js |
| statNum | 28508 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28523 | 5 | — | 0460-statistics-1.js |
| statVal | 28532 | 4 | — | 0460-statistics-1.js |
| statPlain | 28544 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28555 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28567 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28579 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28592 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28599 | 4 | — | 0460-statistics-1.js |
| statMedian | 28609 | 1 | — | 0460-statistics-1.js |
| statSum | 28613 | 5 | — | 0460-statistics-1.js |
| statOne | 28619 | 17 | — | 0460-statistics-1.js |
| allSame | 28639 | 1 | — | 0460-statistics-1.js |
| statLine | 28642 | 17 | — | 0460-statistics-1.js |
| statR2 | 28661 | 10 | — | 0460-statistics-1.js |
| statModels | 28672 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28791 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28801 | 14 | — | 0460-statistics-1.js |
| slipKey | 28843 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28845 | 155 | — | 0460-statistics-1.js |
| importDecode | 29015 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29032 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29053 | 7 | — | 0460-statistics-1.js |
| importParse | 29061 | 33 | — | 0460-statistics-1.js |
| importFailText | 29094 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29105 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29120 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29195 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29219 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29225 | 2 | — | 0460-statistics-1.js |
| noteWord | 29228 | 1 | — | 0460-statistics-1.js |
| noteUses | 29230 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29244 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29907 | 9 | — | 0460-statistics-1.js |
| DISTS | 29917 | 7 | — | 0460-statistics-1.js |
| distCheck | 29926 | 7 | — | 0460-statistics-1.js |
| distPdf | 29934 | 14 | — | 0460-statistics-1.js |
| distMoments | 29969 | 7 | — | 0470-statistics-2.js |
| distRange | 29976 | 8 | — | 0470-statistics-2.js |
| distExpr | 29990 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30007 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30050 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30078 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30094 | 8 | — | 0470-statistics-2.js |
| tickNum | 30102 | 1 | — | 0470-statistics-2.js |
| binStep | 30106 | 10 | — | 0470-statistics-2.js |
| statPoly | 30117 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30138 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30140 | 1 | — | 0470-statistics-2.js |
| statsNow | 30146 | 1 | — | 0470-statistics-2.js |
| statsWith | 30153 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30165 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30188 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30202 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30939 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31304 | 1 | — | 0480-tools-1.js |
| toolMatches | 31305 | 6 | — | 0480-tools-1.js |
| toolTexts | 31316 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31329 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31338 | 4 | — | 0480-tools-1.js |
| toolMoment | 31347 | 1 | — | 0480-tools-1.js |
| toolCopy | 31348 | 1 | — | 0480-tools-1.js |
| toolKeep | 31349 | 1 | — | 0480-tools-1.js |
| toolMemo | 31351 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31352 | 1 | — | 0480-tools-1.js |
| itApi | 31353 | 8 | — | 0480-tools-1.js |
| loadCAD | 31362 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31368 | 4 | — | 0480-tools-1.js |
| cadApi | 31372 | 12 | — | 0480-tools-1.js |
| openCAD | 31384 | 4 | — | 0480-tools-1.js |
| pickCad | 31390 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31415 | 8 | — | 0480-tools-1.js |
| cadArrived | 31423 | 26 | — | 0480-tools-1.js |
| loadAR | 31450 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31453 | 4 | — | 0480-tools-1.js |
| arApi | 31459 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31466 | 3 | — | 0480-tools-1.js |
| loadTech | 31472 | 4 | — | 0480-tools-1.js |
| jsonOf | 31476 | 1 | — | 0480-tools-1.js |
| techApi | 31477 | 23 | — | 0480-tools-1.js |
| openTech | 31500 | 3 | — | 0480-tools-1.js |
| addToolLine | 31505 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31518 | 1 | — | 0480-tools-1.js |
| itKindOf | 31523 | 15 | — | 0480-tools-1.js |
| itWork | 31538 | 4 | — | 0480-tools-1.js |
| itPreview | 31543 | 8 | — | 0480-tools-1.js |
| itCommit | 31552 | 8 | — | 0480-tools-1.js |
| updateItBand | 31563 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31579 | 3 | — | 0480-tools-1.js |
| useTool | 31582 | 11 | — | 0480-tools-1.js |
| toolRow | 31593 | 5 | — | 0480-tools-1.js |
| openTools | 31598 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31664 | 2 | — | 0480-tools-1.js |
| PV | 31667 | 23 | — | 0480-tools-1.js |
| PHYS | 31692 | 144 | — | 0480-tools-1.js |
| sigDigits | 31837 | 8 | — | 0480-tools-1.js |
| sigRound | 31847 | 13 | — | 0480-tools-1.js |
| unitShow | 31861 | 1 | — | 0480-tools-1.js |
| supNum | 31862 | 1 | — | 0480-tools-1.js |
| unitDim | 31865 | 8 | — | 0480-tools-1.js |
| physValue | 31875 | 11 | — | 0480-tools-1.js |
| physParse | 31887 | 6 | — | 0480-tools-1.js |
| physSolve | 31894 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31934 | 193 | — | 0480-tools-1.js |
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
| settingsChanged | 33862 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33898 | 10 | — | 0520-settings.js |
| fitBar | 33914 | 8 | — | 0520-settings.js |
| fitEntry | 33932 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33948 | 10 | — | 0520-settings.js |
| precisionSheet | 33959 | 14 | — | 0520-settings.js |
| cycle | 33973 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33999 | 5 | — | 0530-about.js |
| shareApp | 34005 | 6 | — | 0530-about.js |
| sendFeedback | 34013 | 9 | — | 0530-about.js |
| openAbout | 34022 | 51 | — | 0530-about.js |
| loadLicenses | 34074 | 10 | — | 0530-about.js |
| openLicenses | 34084 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34114 | 1 | — | 0540-pro.js |
| proPrompt | 34120 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34157 | 5 | — | 0540-pro.js |
| openTerms | 34165 | 1 | — | 0540-pro.js |
| cautionLine | 34171 | 4 | — | 0540-pro.js |
| joinSentences | 34176 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34181 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34193 | 1 | — | 0540-pro.js |
| PRO_LINE | 34195 | 24 | — | 0540-pro.js |
| PRO_INFO | 34220 | 32 | — | 0540-pro.js |
| proFeatures | 34256 | 7 | — | 0540-pro.js |
| proIco | 34286 | 6 | — | 0540-pro.js |
| freeFeatures | 34293 | 6 | — | 0540-pro.js |
| openPro | 34299 | 7 | — | 0540-pro.js |
| proStrip | 34310 | 18 | — | 0540-pro.js |
| fillPro | 34328 | 78 | — | 0540-pro.js |
| buyPro | 34406 | 4 | — | 0540-pro.js |
| restorePro | 34410 | 5 | — | 0540-pro.js |
| proChanged | 34416 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34432 | 30 | — | 0550-export.js |
| plainNumber | 34467 | 4 | — | 0550-export.js |
| clearHistImport | 34479 | 4 | histImport | 0550-export.js |
| importHistory | 34483 | 6 | histImport | 0550-export.js |
| csvContext | 34504 | 6 | — | 0550-export.js |
| readContext | 34510 | 13 | — | 0550-export.js |
| mapSnapshot | 34523 | 1 | — | 0550-export.js |
| fitFormOk | 34528 | 1 | — | 0550-export.js |
| histArith | 34534 | 28 | — | 0550-export.js |
| histValueOk | 34562 | 1 | — | 0550-export.js |
| histDec | 34570 | 1 | — | 0550-export.js |
| histKindCell | 34578 | 1 | — | 0550-export.js |
| histValueCell | 34585 | 1 | — | 0550-export.js |
| histSolFits | 34588 | 9 | — | 0550-export.js |
| histValueFits | 34600 | 21 | — | 0550-export.js |
| histToolFromFile | 34625 | 15 | — | 0550-export.js |
| histKeyExpr | 34641 | 1 | — | 0550-export.js |
| histFromComma | 34643 | 7 | — | 0550-export.js |
| histFromFile | 34654 | 6 | — | 0550-export.js |
| histExprFromFile | 34663 | 4 | — | 0550-export.js |
| histMinute | 34669 | 1 | — | 0550-export.js |
| histFileSame | 34682 | 23 | — | 0550-export.js |
| histAnswerKey | 34708 | 6 | — | 0550-export.js |
| histSameLine | 34717 | 2 | — | 0550-export.js |
| renumberRead | 34723 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34738 | 6 | — | 0550-export.js |
| parseHistoryFile | 34745 | 91 | — | 0550-export.js |
| histCsvKey | 34861 | 1 | — | 0550-export.js |
| readHistoryFile | 34870 | 85 | histPinned | 0550-export.js |
| historyFileText | 34959 | 1 | — | 0550-export.js |
| exportHistory | 34962 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34993 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34998 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35006 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35016 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35022 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35031 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35049 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35079 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35102 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35109 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35144 | 7 | — | 0570-back-pause.js |
| resetKeys | 35155 | 5 | — | 0570-back-pause.js |
| resetSheet | 35160 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35185 | 12 | — | 0570-back-pause.js |
| undoReady | 35199 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35203 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35205 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35208 | 7 | — | 0570-back-pause.js |
| resetAll | 35215 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35245 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35251 | 10 | — | 0570-back-pause.js |
| resetUndo | 35261 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35321 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35330 | 4 | — | 0570-back-pause.js |
| plainObj | 35334 | 1 | — | 0570-back-pause.js |
| keptInner | 35336 | 1 | — | 0570-back-pause.js |
| nameOk | 35338 | 1 | — | 0570-back-pause.js |
| textOk | 35339 | 1 | — | 0570-back-pause.js |
| defVarOk | 35340 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35341 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35344 | 2 | — | 0570-back-pause.js |
| backupValue | 35347 | 53 | — | 0570-back-pause.js |
| backupCheck | 35403 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35452 | 4 | — | 0570-back-pause.js |
| utf8Size | 35477 | 10 | — | 0570-back-pause.js |
| megabytes | 35487 | 1 | — | 0570-back-pause.js |
| groupedInt | 35488 | 1 | — | 0570-back-pause.js |
| backupOver | 35490 | 35 | — | 0570-back-pause.js |
| backupData | 35526 | 23 | — | 0570-back-pause.js |
| backupExport | 35549 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35586 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35600 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35618 | 13 | — | 0570-back-pause.js |
| backupArrived | 35632 | 7 | — | 0570-back-pause.js |
| backupSheet | 35640 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35670 | 12 | — | 0570-back-pause.js |
| backupApply | 35682 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35730 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35731 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35764 | 3 | — | 0580-boot.js |
| activeSkin | 35767 | 1 | — | 0580-boot.js |
| skinFace | 35769 | 6 | — | 0580-boot.js |
| openSettingAt | 35776 | 8 | — | 0580-boot.js |
| openThemes | 35785 | 5 | — | 0580-boot.js |
| closeSkinTip | 35795 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35796 | 21 | skinTip | 0580-boot.js |
| tellBars | 35820 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35830 | 7 | — | 0580-boot.js |
| addKeyHint | 35838 | 4 | — | 0580-boot.js |
| syncKeyHints | 35842 | 6 | — | 0580-boot.js |
| fitKeyHints | 35850 | 13 | — | 0580-boot.js |
| applyTheme | 35864 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35895 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35919 | 20 | — | 0580-boot.js |
| chooseLanguage | 35942 | 5 | — | 0580-boot.js |
| langAutoLabel | 35948 | 5 | — | 0580-boot.js |
| langAutoNote | 35953 | 1 | — | 0580-boot.js |
| setLanguage | 35954 | 25 | — | 0580-boot.js |
| boot | 36003 | 28 | — | 0580-boot.js |
| startupMark | 36036 | 8 | — | 0580-boot.js |
| startEngine | 36044 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
