# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,102、ページの関数の一番上の関数 1,575、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22433 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30203 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29245 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23806 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22177 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5066 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27105 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25227 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15997 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33661 | 202 | settings | 0520-settings.js |
| openPlot | 13158 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21263 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24445 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31935 | 193 | tools | 0480-tools-1.js |
| openWhole | 8680 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18583 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20257 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19348 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16220 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21055 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30940 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28846 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10949 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25534 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31693 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16785 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15742 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15497 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13835 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20729 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11111 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1527 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2518 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27338 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1399 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10413 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1534 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2024 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2259 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25707 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7833 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2483 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25835 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29119 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1531 | 45 | 2 | keepLine, releaseKept |
| histSel | 1507 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1536 | 7 | 2 | liveCell, liveCellOff |
| page | 1818 | 7 | 2 | setPage, settingsChanged |
| sugData | 12015 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35730 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1507 | 4 | 2 | closeNews, showNews |
| memory | 1509 | 4 | 2 | memAdd, memOp |
| fromBand | 1537 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5043 | 3 | 2 | commit, commitWork |
| stopping | 5043 | 3 | 2 | commit, commitWork |
| skinTip | 35795 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1507 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1536 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1607 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 725 | 1 | 2 | openSettings, saveSettings |
| livePending | 1535 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5043 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11475 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12015 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34477 | 1 | 2 | clearHistImport, importHistory |
| S | 693 | 79 | 1 | openSettings |
| NF | 764 | 46 | 1 | applyNumFmt |
| commaMode | 764 | 36 | 1 | applyNumFmt |
| engineReady | 3086 | 11 | 1 | startEngine |
| ansNos | 1416 | 8 | 1 | setAnsNos |
| PRO | 986 | 6 | 1 | proChanged |
| keysFolded | 2068 | 6 | 1 | foldKeys |
| dualKeys | 2024 | 5 | 1 | applyDualKeys |
| histTouching | 1550 | 4 | 1 | histTouchEnd |
| rpnKeys | 1977 | 4 | 1 | buildKeypad |
| digitsSeen | 26550 | 4 | 1 | digitsMark |
| histReveal | 1540 | 3 | 1 | revealHistLine |
| pinch | 1667 | 3 | 1 | bindPinch |
| engineName | 33990 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1535 | 2 | 1 | showPreview |
| progEl | 2196 | 2 | 1 | progBand |
| previewTimer | 3086 | 2 | 1 | exprChanged |
| busyTimer | 5043 | 2 | 1 | commitWork |
| flashTimer | 5337 | 2 | 1 | flashRecorded |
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
| symPage | 1937 | 23 | — | 0080-elements-1.js |
| symFields | 1961 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1978 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2026 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2049 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2050 | 12 | — | 0080-elements-1.js |
| foldKeys | 2069 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2085 | 35 | — | 0080-elements-1.js |
| setPage | 2120 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2133 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2146 | 9 | — | 0080-elements-1.js |
| progOn | 2166 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2167 | 4 | — | 0080-elements-1.js |
| progType | 2172 | 7 | — | 0080-elements-1.js |
| progInt | 2180 | 5 | — | 0080-elements-1.js |
| progParts | 2185 | 11 | — | 0080-elements-1.js |
| progBand | 2197 | 10 | progEl | 0080-elements-1.js |
| progSave | 2207 | 1 | — | 0080-elements-1.js |
| rpnClean | 2223 | 9 | — | 0080-elements-1.js |
| rpnItem | 2233 | 8 | — | 0080-elements-1.js |
| rpnLine | 2242 | 1 | — | 0080-elements-1.js |
| rpnFill | 2244 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2251 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2258 | 1 | — | 0080-elements-1.js |
| rpnSave | 2260 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2261 | 1 | — | 0080-elements-1.js |
| rpnKey | 2265 | 7 | — | 0080-elements-1.js |
| rpnArg | 2275 | 14 | — | 0080-elements-1.js |
| rpnWork | 2292 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2302 | 1 | — | 0080-elements-1.js |
| rpnTake | 2303 | 15 | — | 0080-elements-1.js |
| rpnOp | 2318 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2343 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2354 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2365 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2371 | 7 | — | 0080-elements-1.js |
| rpnShown | 2382 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2395 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2426 | 6 | — | 0080-elements-1.js |
| progRefresh | 2433 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2438 | 37 | — | 0080-elements-1.js |
| offerUndo | 2484 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2489 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2507 | 8 | — | 0080-elements-1.js |
| tgt | 2519 | 1 | — | 0080-elements-1.js |
| targetChanged | 2520 | 1 | — | 0080-elements-1.js |
| boxSelected | 2522 | 1 | — | 0080-elements-1.js |
| insert | 2523 | 32 | — | 0080-elements-1.js |
| naturalKey | 2560 | 17 | — | 0080-elements-1.js |
| naturalMove | 2579 | 11 | — | 0080-elements-1.js |
| mlOn | 2597 | 1 | — | 0080-elements-1.js |
| mlLoad | 2598 | 10 | — | 0080-elements-1.js |
| mlSetup | 2609 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2638 | 1 | — | 0080-elements-1.js |
| mlFromField | 2641 | 12 | — | 0080-elements-1.js |
| mlChanged | 2654 | 12 | — | 0080-elements-1.js |
| mlTidy | 2669 | 5 | — | 0080-elements-1.js |
| mlWords | 2675 | 5 | — | 0080-elements-1.js |
| mlTeX | 2685 | 15 | — | 0080-elements-1.js |
| mlInsert | 2701 | 11 | — | 0080-elements-1.js |
| mlAction | 2713 | 9 | — | 0080-elements-1.js |
| action | 2722 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2812 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2930 | 14 | — | 0080-elements-1.js |
| autosize | 2944 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2966 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2973 | 15 | — | 0080-elements-1.js |
| revealX | 2988 | 15 | — | 0080-elements-1.js |
| focusExpr | 3003 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3021 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3053 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3069 | 7 | — | 0090-elements-2.js |
| normalizeField | 3076 | 7 | — | 0090-elements-2.js |
| noteField | 3093 | 9 | — | 0090-elements-2.js |
| stepField | 3102 | 13 | — | 0090-elements-2.js |
| syncTyping | 3117 | 1 | — | 0090-elements-2.js |
| exprChanged | 3118 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3139 | 1 | — | 0090-elements-2.js |
| updateMathView | 3143 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3173 | 8 | — | 0090-elements-2.js |
| mathMarks | 3184 | 9 | — | 0090-elements-2.js |
| naturalSource | 3196 | 8 | — | 0090-elements-2.js |
| revealAt | 3204 | 10 | — | 0090-elements-2.js |
| revealIn | 3215 | 5 | — | 0090-elements-2.js |
| inputNotes | 3252 | 80 | — | 0090-elements-2.js |
| withNotes | 3333 | 10 | — | 0090-elements-2.js |
| previewFor | 3345 | 25 | — | 0090-elements-2.js |
| runPreview | 3370 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3407 | 16 | — | 0090-elements-2.js |
| shownText | 3424 | 6 | — | 0090-elements-2.js |
| displayResult | 3430 | 6 | — | 0090-elements-2.js |
| copyResultText | 3438 | 5 | — | 0090-elements-2.js |
| latexOf | 3446 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3480 | 20 | — | 0090-elements-2.js |
| ungroupText | 3502 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3508 | 4 | — | 0090-elements-2.js |
| resultText | 3512 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3523 | 40 | — | 0090-elements-2.js |
| supText | 3576 | 1 | — | 0090-elements-2.js |
| topApprox | 3578 | 13 | — | 0090-elements-2.js |
| resultLines | 3592 | 7 | — | 0090-elements-2.js |
| hasUnits | 3600 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3605 | 7 | — | 0090-elements-2.js |
| numberNodes | 3615 | 41 | — | 0090-elements-2.js |
| plainInto | 3657 | 13 | — | 0090-elements-2.js |
| groupText | 3676 | 14 | — | 0090-elements-2.js |
| mathWords | 3694 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3758 | 8 | — | 0090-elements-2.js |
| mjLoad | 3772 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3792 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3829 | 7 | — | 0090-elements-2.js |
| showResult | 3836 | 20 | — | 0090-elements-2.js |
| fitLines | 3858 | 27 | — | 0090-elements-2.js |
| mathResult | 3891 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4031 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4032 | 6 | — | 0090-elements-2.js |
| endsOpen | 4039 | 1 | — | 0090-elements-2.js |
| localMessage | 4040 | 13 | — | 0090-elements-2.js |
| sayable | 4061 | 1 | — | 0090-elements-2.js |
| POLE | 4062 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4063 | 1 | — | 0090-elements-2.js |
| typedCall | 4065 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4076 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4089 | 1 | — | 0100-giac-1.js |
| casKind | 4090 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4109 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4121 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4131 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4141 | 10 | — | 0100-giac-1.js |
| casHint | 4152 | 13 | — | 0100-giac-1.js |
| casLoad | 4168 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4172 | 9 | — | 0100-giac-1.js |
| casFailText | 4183 | 1 | — | 0100-giac-1.js |
| casPlain | 4190 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4191 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4196 | 6 | — | 0100-giac-1.js |
| casSame | 4204 | 5 | — | 0100-giac-1.js |
| casNum | 4225 | 6 | — | 0100-giac-1.js |
| casClose | 4233 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4238 | 1 | — | 0100-giac-1.js |
| listOf | 4239 | 1 | — | 0100-giac-1.js |
| casCheck | 4240 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4348 | 5 | — | 0100-giac-1.js |
| casDefinite | 4358 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4410 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4442 | 23 | — | 0100-giac-1.js |
| topSplit | 4466 | 9 | — | 0100-giac-1.js |
| casAngled | 4481 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4487 | 12 | — | 0100-giac-1.js |
| casTry | 4499 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4634 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4653 | 65 | — | 0100-giac-1.js |
| topArgs | 4719 | 10 | — | 0100-giac-1.js |
| engineForm | 4733 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4734 | 77 | — | 0100-giac-1.js |
| exactAgain | 4822 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4833 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4870 | 15 | — | 0100-giac-1.js |
| quantityName | 4885 | 1 | — | 0100-giac-1.js |
| dimText | 4887 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4899 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4904 | 25 | — | 0100-giac-1.js |
| showPreview | 4937 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4949 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4950 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4951 | 36 | — | 0100-giac-1.js |
| inchHint | 4990 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5001 | 1 | — | 0100-giac-1.js |
| symbolNote | 5004 | 20 | — | 0100-giac-1.js |
| inchNote | 5024 | 11 | — | 0100-giac-1.js |
| cutMessage | 5036 | 6 | — | 0100-giac-1.js |
| commit | 5054 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5066 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5331 | 1 | — | 0100-giac-1.js |
| keptStale | 5332 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5334 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5338 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5345 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5389 | 19 | — | 0100-giac-1.js |
| releaseKept | 5410 | 31 | kept | 0100-giac-1.js |
| keptCut | 5446 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5494 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5517 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5527 | 16 | — | 0100-giac-1.js |
| definitionMade | 5543 | 27 | — | 0100-giac-1.js |
| setInput | 5570 | 8 | — | 0100-giac-1.js |
| hasAns | 5584 | 1 | — | 0110-giac-2.js |
| ansResolved | 5585 | 13 | — | 0110-giac-2.js |
| ansAgain | 5603 | 22 | ansLater | 0110-giac-2.js |
| announce | 5648 | 7 | — | 0110-giac-2.js |
| formBoxes | 5681 | 1 | — | 0110-giac-2.js |
| cfRow | 5683 | 1 | — | 0110-giac-2.js |
| cfCol | 5684 | 1 | — | 0110-giac-2.js |
| cfOp | 5685 | 1 | — | 0110-giac-2.js |
| cfBig | 5686 | 1 | — | 0110-giac-2.js |
| cfT | 5687 | 1 | — | 0110-giac-2.js |
| cfLbl | 5688 | 1 | — | 0110-giac-2.js |
| textWidth | 5788 | 1 | — | 0110-giac-2.js |
| cfTeX | 5790 | 1 | — | 0110-giac-2.js |
| renderTeX | 5791 | 4 | — | 0110-giac-2.js |
| scanBox | 5799 | 11 | — | 0110-giac-2.js |
| boxText | 5811 | 5 | — | 0110-giac-2.js |
| isName | 5816 | 1 | — | 0110-giac-2.js |
| asUnknown | 5819 | 5 | — | 0110-giac-2.js |
| formUnknown | 5827 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5829 | 9 | — | 0110-giac-2.js |
| formVar | 5839 | 5 | — | 0110-giac-2.js |
| formValue | 5844 | 10 | — | 0110-giac-2.js |
| eqNames | 5855 | 4 | — | 0110-giac-2.js |
| countEq | 5859 | 1 | — | 0110-giac-2.js |
| formProblems | 5861 | 36 | — | 0110-giac-2.js |
| formMissing | 5898 | 9 | — | 0110-giac-2.js |
| openForm | 5908 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6029 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6091 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6115 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6165 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6169 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6204 | 7 | — | 0110-giac-2.js |
| showCellPos | 6211 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6216 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6244 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6254 | 1 | — | 0110-giac-2.js |
| buildEquations | 6255 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6289 | 2 | — | 0110-giac-2.js |
| removeEquation | 6291 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6302 | 6 | — | 0110-giac-2.js |
| eqSide | 6309 | 5 | — | 0110-giac-2.js |
| solveExpr | 6314 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6328 | 4 | — | 0110-giac-2.js |
| closeForm | 6332 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6344 | 4 | — | 0110-giac-2.js |
| focusBox | 6351 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6360 | 11 | — | 0110-giac-2.js |
| formEnter | 6374 | 17 | — | 0110-giac-2.js |
| formChanged | 6391 | 63 | — | 0110-giac-2.js |
| revealResult | 6458 | 14 | — | 0110-giac-2.js |
| formInsert | 6473 | 17 | — | 0110-giac-2.js |
| formCalculate | 6490 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6523 | 8 | — | 0110-giac-2.js |
| formRestore | 6531 | 8 | — | 0110-giac-2.js |
| formRemember | 6540 | 19 | — | 0110-giac-2.js |
| keepDraft | 6562 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6567 | 5 | — | 0110-giac-2.js |
| formStep | 6573 | 14 | — | 0110-giac-2.js |
| formClear | 6587 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6598 | 23 | — | 0110-giac-2.js |
| matrixCells | 6622 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6632 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6645 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6662 | 11 | — | 0110-giac-2.js |
| pasteValue | 6675 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6683 | 10 | — | 0110-giac-2.js |
| pastedValues | 6694 | 12 | — | 0110-giac-2.js |
| pasteText | 6708 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6714 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6781 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6790 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6819 | 27 | — | 0110-giac-2.js |
| parseBlock | 6846 | 17 | — | 0110-giac-2.js |
| formPaste | 6863 | 42 | — | 0110-giac-2.js |
| splitTop | 6907 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6918 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6961 | 8 | — | 0110-giac-2.js |
| hasX | 6975 | 1 | — | 0110-giac-2.js |
| hasVar | 6976 | 1 | — | 0110-giac-2.js |
| r6 | 6977 | 1 | — | 0110-giac-2.js |
| eqVars | 6978 | 4 | — | 0110-giac-2.js |
| formGraphable | 6982 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7002 | 11 | — | 0110-giac-2.js |
| around | 7013 | 1 | — | 0110-giac-2.js |
| pairText | 7014 | 1 | — | 0110-giac-2.js |
| formGraph | 7015 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7099 | 11 | — | 0120-giac-3.js |
| plotSystem | 7111 | 15 | — | 0120-giac-3.js |
| matrixRows | 7137 | 15 | — | 0120-giac-3.js |
| graphRoute | 7152 | 32 | — | 0120-giac-3.js |
| graphOf | 7184 | 23 | — | 0120-giac-3.js |
| graphLabel | 7208 | 2 | — | 0120-giac-3.js |
| plottable | 7215 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7224 | 1 | — | 0120-giac-3.js |
| beforeClose | 7226 | 4 | — | 0120-giac-3.js |
| selectBox | 7232 | 17 | — | 0120-giac-3.js |
| firstPart | 7251 | 5 | — | 0120-giac-3.js |
| referenceParts | 7269 | 1 | — | 0120-giac-3.js |
| referenceText | 7270 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7271 | 1 | — | 0120-giac-3.js |
| lineRefs | 7273 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7274 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7296 | 16 | — | 0120-giac-3.js |
| rowValue | 7317 | 7 | — | 0120-giac-3.js |
| insertText | 7327 | 7 | — | 0120-giac-3.js |
| wrapValue | 7334 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7348 | 7 | — | 0120-giac-3.js |
| roundHowText | 7356 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7362 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7387 | 4 | — | 0120-giac-3.js |
| halfUlp | 7392 | 5 | — | 0120-giac-3.js |
| keptValue | 7404 | 7 | — | 0120-giac-3.js |
| applyUnc | 7413 | 10 | — | 0120-giac-3.js |
| settlePM | 7427 | 1 | — | 0120-giac-3.js |
| settleUnc | 7432 | 21 | — | 0120-giac-3.js |
| pmRight | 7471 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7472 | 1 | — | 0120-giac-3.js |
| lossKind | 7473 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7488 | 1 | — | 0120-giac-3.js |
| lossFound | 7491 | 17 | — | 0120-giac-3.js |
| settleLoss | 7510 | 31 | — | 0120-giac-3.js |
| lossPreview | 7543 | 6 | — | 0120-giac-3.js |
| decParts | 7551 | 6 | — | 0120-giac-3.js |
| sigDigits | 7558 | 1 | — | 0120-giac-3.js |
| roundSig | 7560 | 12 | — | 0120-giac-3.js |
| decAgree | 7573 | 7 | — | 0120-giac-3.js |
| curPrecision | 7581 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7585 | 1 | — | 0120-giac-3.js |
| ansBack | 7601 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7620 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7623 | 1 | — | 0120-giac-3.js |
| bigTried | 7624 | 1 | — | 0120-giac-3.js |
| hpGet | 7625 | 1 | — | 0120-giac-3.js |
| selUnc | 7629 | 5 | — | 0120-giac-3.js |
| lineUsable | 7635 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7637 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7641 | 5 | — | 0120-giac-3.js |
| refApprox | 7647 | 10 | — | 0120-giac-3.js |
| refineRefs | 7661 | 30 | — | 0120-giac-3.js |
| lineAgain | 7696 | 1 | — | 0120-giac-3.js |
| bigExact | 7697 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7739 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7751 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7757 | 4 | — | 0120-giac-3.js |
| insertResult | 7762 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7800 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7809 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7811 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7817 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7818 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7826 | 1 | — | 0120-giac-3.js |
| renderHistory | 7834 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7873 | 4 | — | 0120-giac-3.js |
| drawOlder | 7877 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7892 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7896 | 12 | — | 0120-giac-3.js |
| historyItem | 7909 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7972 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7998 | 16 | — | 0120-giac-3.js |
| oneItems | 8020 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8021 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8022 | 11 | — | 0120-giac-3.js |
| oneLines | 8033 | 14 | — | 0120-giac-3.js |
| edgeFade | 8049 | 6 | — | 0120-giac-3.js |
| fadeSel | 8059 | 1 | — | 0120-giac-3.js |
| fadesIn | 8060 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8073 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8082 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8108 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8159 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8160 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8168 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8202 | 89 | — | 0120-giac-3.js |
| functionOfX | 8294 | 8 | — | 0120-giac-3.js |
| outerParens | 8303 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8322 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8381 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8391 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8401 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8414 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8418 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8430 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8441 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8444 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8464 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8470 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8471 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8478 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8505 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8525 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8638 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8680 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8869 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8934 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8966 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8986 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10098 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10110 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10133 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10136 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10140 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10157 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10158 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10170 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10181 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10243 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10282 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10397 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10439 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10446 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10447 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10460 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10461 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10462 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10468 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10494 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10502 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10568 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10610 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10619 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10628 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10637 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10647 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10661 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10677 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10682 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10694 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10695 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10696 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10698 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10701 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10708 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10720 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10721 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10723 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10732 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10735 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10746 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10747 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10764 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10779 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10780 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10782 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10829 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10847 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10855 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10876 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10877 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10888 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10901 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10935 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10949 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11103 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11112 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11130 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11139 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11160 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11166 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11187 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11193 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11203 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11218 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11250 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11255 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11294 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11316 | 17 | — | 0150-a-line-of-the.js |
| panel | 11335 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11380 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11447 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11455 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11476 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11481 | 14 | — | 0160-examples.js |
| runStarter | 11495 | 6 | nextOpts | 0160-examples.js |
| useExample | 11645 | 5 | — | 0160-examples.js |
| openExamples | 11650 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11684 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11719 | 7 | — | 0170-catalogs.js |
| catName | 11763 | 1 | — | 0170-catalogs.js |
| openCatalog | 11882 | 73 | — | 0170-catalogs.js |
| catalogRow | 11955 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11988 | 11 | — | 0170-catalogs.js |
| useItem | 11999 | 5 | — | 0170-catalogs.js |
| unitText | 12041 | 5 | — | 0170-catalogs.js |
| loadSugData | 12046 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12053 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12081 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12097 | 15 | — | 0170-catalogs.js |
| unitsIn | 12114 | 14 | — | 0170-catalogs.js |
| unitNote | 12128 | 1 | — | 0170-catalogs.js |
| conversionChips | 12130 | 13 | — | 0170-catalogs.js |
| nameChips | 12145 | 40 | — | 0170-catalogs.js |
| unitCategory | 12186 | 4 | — | 0170-catalogs.js |
| showSuggest | 12190 | 11 | — | 0170-catalogs.js |
| applySuggest | 12202 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12223 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12265 | 62 | — | 0170-catalogs.js |
| argContext | 12332 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12350 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12386 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12414 | 1 | — | 0180-plot.js |
| topParts | 12416 | 12 | — | 0180-plot.js |
| topEquals | 12429 | 9 | — | 0180-plot.js |
| lineItems | 12441 | 28 | — | 0180-plot.js |
| equal2dKey | 12473 | 1 | — | 0180-plot.js |
| equal2dFor | 12474 | 9 | — | 0180-plot.js |
| plotItems | 12483 | 7 | — | 0180-plot.js |
| itemDefines | 12493 | 1 | — | 0180-plot.js |
| boxKind | 12507 | 1 | — | 0180-plot.js |
| tRange | 12509 | 1 | — | 0180-plot.js |
| sampleCurve | 12511 | 27 | — | 0180-plot.js |
| marchCells | 12540 | 48 | — | 0180-plot.js |
| gridAxis | 12588 | 1 | — | 0180-plot.js |
| computeImplicit | 12590 | 50 | — | 0180-plot.js |
| implicitWindow | 12641 | 8 | — | 0180-plot.js |
| shownExpr | 12652 | 1 | — | 0180-plot.js |
| setItems | 12653 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12693 | 1 | — | 0190-sliders.js |
| sliderLetters | 12695 | 13 | — | 0190-sliders.js |
| withSliders | 12709 | 4 | — | 0190-sliders.js |
| sliderOf | 12716 | 9 | — | 0190-sliders.js |
| sliderSet | 12725 | 5 | — | 0190-sliders.js |
| sliderNum | 12731 | 5 | — | 0190-sliders.js |
| sliderValues | 12736 | 5 | — | 0190-sliders.js |
| sliderShown | 12741 | 1 | — | 0190-sliders.js |
| sliderBox | 12744 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12870 | 22 | — | 0190-sliders.js |
| sliderGif | 12894 | 39 | — | 0190-sliders.js |
| frameWithBand | 12934 | 12 | — | 0190-sliders.js |
| closedCurve | 12948 | 6 | — | 0190-sliders.js |
| selfCrossings | 12960 | 35 | — | 0190-sliders.js |
| crossesItself | 12995 | 38 | — | 0190-sliders.js |
| overlapShare | 13036 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13072 | 1 | — | 0190-sliders.js |
| curveValue | 13073 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13087 | 23 | — | 0190-sliders.js |
| computeCurves | 13110 | 9 | — | 0190-sliders.js |
| curvesBox | 13120 | 8 | — | 0190-sliders.js |
| drawCurves | 13128 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13148 | 10 | — | 0190-sliders.js |
| openPlot | 13158 | 197 | — | 0190-sliders.js |
| openPlotWith | 13363 | 30 | — | 0190-sliders.js |
| askEngine | 13399 | 4 | — | 0190-sliders.js |
| numValue | 13407 | 4 | — | 0190-sliders.js |
| exactText | 13412 | 4 | — | 0190-sliders.js |
| applyPending | 13417 | 45 | — | 0190-sliders.js |
| compute | 13462 | 92 | — | 0190-sliders.js |
| autoView | 13554 | 50 | — | 0190-sliders.js |
| ctlRoom | 13605 | 4 | — | 0190-sliders.js |
| withoutRoom | 13610 | 5 | — | 0190-sliders.js |
| gifRoom | 13616 | 5 | — | 0190-sliders.js |
| niceStep | 13621 | 6 | — | 0190-sliders.js |
| engineNum | 13628 | 3 | — | 0190-sliders.js |
| fmt | 13632 | 7 | — | 0190-sliders.js |
| gridValues | 13641 | 8 | — | 0190-sliders.js |
| viewOk | 13650 | 4 | — | 0190-sliders.js |
| draw | 13654 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13765 | 27 | — | 0190-sliders.js |
| shortValue | 13794 | 10 | — | 0190-sliders.js |
| zoom | 13804 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13835 | 134 | — | 0190-sliders.js |
| showPoint | 13969 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13995 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14044 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14045 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14050 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14066 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14070 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14071 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14086 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14113 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14123 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14144 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14196 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14200 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14201 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14203 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14212 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14223 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14234 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14245 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14269 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14282 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14303 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14310 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14317 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14336 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14354 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14356 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14369 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14396 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14398 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14403 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14416 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14424 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14426 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14445 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14468 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14474 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14481 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14500 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14526 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14538 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14551 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14558 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14559 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14561 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14562 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14568 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14585 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14612 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14680 | 56 | — | 0230-area.js |
| syncAreaBox | 14737 | 8 | — | 0230-area.js |
| setAreaOpen | 14747 | 11 | — | 0230-area.js |
| revToggled | 14760 | 11 | — | 0230-area.js |
| revFailed | 14779 | 6 | — | 0230-area.js |
| revLit | 14785 | 1 | — | 0230-area.js |
| revTo3d | 14786 | 25 | — | 0230-area.js |
| revHint | 14813 | 13 | — | 0230-area.js |
| revReady | 14828 | 7 | — | 0230-area.js |
| buildShapes | 14839 | 27 | — | 0230-area.js |
| buildShapes2d | 14866 | 1 | — | 0230-area.js |
| drawShape2d | 14869 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14880 | 19 | — | 0230-area.js |
| areaG | 14899 | 1 | — | 0230-area.js |
| areaTyped | 14903 | 1 | — | 0230-area.js |
| areaPairChanged | 14904 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14971 | 16 | — | 0230-area.js |
| findCrossings | 14989 | 32 | — | 0230-area.js |
| niceNumber | 15023 | 14 | — | 0230-area.js |
| short | 15037 | 1 | — | 0230-area.js |
| numberPart | 15039 | 4 | — | 0230-area.js |
| splitRoots | 15044 | 8 | — | 0230-area.js |
| computeArea | 15055 | 10 | — | 0230-area.js |
| areaKey | 15066 | 4 | — | 0230-area.js |
| showAreaMode | 15070 | 7 | — | 0230-area.js |
| setAreaMode | 15077 | 11 | — | 0230-area.js |
| revealArea | 15089 | 9 | — | 0230-area.js |
| computeAreaOnly | 15099 | 72 | — | 0230-area.js |
| numberPartVec | 15171 | 1 | — | 0230-area.js |
| seriesY | 15174 | 11 | — | 0230-area.js |
| drawArea | 15185 | 88 | — | 0230-area.js |
| fmtK | 15274 | 5 | — | 0230-area.js |
| revState | 15280 | 4 | — | 0230-area.js |
| revUndoable | 15284 | 12 | — | 0230-area.js |
| revRestore | 15296 | 7 | — | 0230-area.js |
| revOpen | 15304 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15323 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15324 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15326 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15331 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15341 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15344 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15357 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15391 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15398 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15406 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15426 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15436 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15440 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15495 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15497 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15635 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15662 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15742 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15886 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15918 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15931 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15947 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15948 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15950 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15962 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15975 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15982 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15986 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15997 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16203 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16220 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16386 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16404 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16407 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16431 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16451 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16458 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16483 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16496 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16562 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16676 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16711 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16724 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16754 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16776 | 1 | — | 0260-volume.js |
| shapeTo3d | 16778 | 7 | — | 0260-volume.js |
| buildVolume3d | 16785 | 143 | — | 0260-volume.js |
| volumeAuto | 16930 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16942 | 6 | — | 0260-volume.js |
| drawSphere | 16950 | 25 | — | 0260-volume.js |
| clearVolume | 16976 | 8 | — | 0260-volume.js |
| setVolumeShade | 16986 | 15 | — | 0260-volume.js |
| solidNow | 17009 | 7 | — | 0260-volume.js |
| showSolidValues | 17016 | 17 | — | 0260-volume.js |
| solidRefresh | 17034 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17039 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17046 | 30 | — | 0260-volume.js |
| volumeSetup | 17077 | 10 | — | 0260-volume.js |
| realRegion | 17097 | 9 | — | 0260-volume.js |
| findRealRegion | 17106 | 58 | — | 0260-volume.js |
| signChanges | 17165 | 9 | — | 0260-volume.js |
| polar | 17174 | 1 | — | 0260-volume.js |
| regionExpr | 17177 | 6 | — | 0260-volume.js |
| regionNumeric | 17185 | 10 | — | 0260-volume.js |
| regionDigits | 17196 | 1 | — | 0260-volume.js |
| regionExact | 17202 | 1 | — | 0260-volume.js |
| regionIntegral | 17205 | 9 | — | 0260-volume.js |
| aboutValue | 17215 | 1 | — | 0260-volume.js |
| computeVolume | 17218 | 32 | — | 0260-volume.js |
| encOffer | 17253 | 9 | — | 0260-volume.js |
| computeSurface | 17264 | 64 | — | 0260-volume.js |
| encD | 17351 | 1 | — | 0260-volume.js |
| encGrid | 17353 | 5 | — | 0260-volume.js |
| encParts | 17359 | 22 | — | 0260-volume.js |
| encEdge | 17383 | 14 | — | 0260-volume.js |
| nearSimples | 17398 | 12 | — | 0260-volume.js |
| nearSimple | 17410 | 1 | — | 0260-volume.js |
| shiftSq | 17412 | 1 | — | 0260-volume.js |
| encValues | 17414 | 1 | — | 0260-volume.js |
| encRound | 17416 | 39 | — | 0260-volume.js |
| encRect | 17457 | 33 | — | 0260-volume.js |
| encSum | 17492 | 28 | — | 0260-volume.js |
| encNumeric | 17522 | 6 | — | 0260-volume.js |
| encText | 17529 | 12 | — | 0260-volume.js |
| encExpr | 17543 | 13 | — | 0260-volume.js |
| encIntegral | 17558 | 20 | — | 0260-volume.js |
| encRegion | 17581 | 34 | — | 0260-volume.js |
| computeEnclosed | 17616 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17706 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17707 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17721 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17738 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17740 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17839 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17911 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17928 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17928 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17930 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17937 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17952 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17960 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17966 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18000 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18010 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18022 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18106 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18112 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18130 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18203 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18205 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18214 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18239 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18270 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18336 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18356 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18369 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18380 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18381 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18387 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18437 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18438 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18444 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18468 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18477 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18508 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18515 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18518 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18525 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18543 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18547 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18570 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18577 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18582 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18583 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18766 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18779 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18829 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18837 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18853 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18887 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18905 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18906 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18913 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18919 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18931 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18936 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18951 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18970 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18991 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19041 | 10 | — | 0290-3d-plot-1.js |
| labText | 19052 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19055 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19056 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19067 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19082 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19087 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19106 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19121 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19150 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19152 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19154 | 1 | — | 0290-3d-plot-1.js |
| digits | 19156 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19166 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19170 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19177 | 29 | — | 0290-3d-plot-1.js |
| digText | 19207 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19216 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19218 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19220 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19224 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19236 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19316 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19325 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19341 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19348 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19517 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19544 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19573 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19594 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19606 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19619 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19632 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19692 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19695 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19724 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19802 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19833 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19875 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19921 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19928 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19934 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19943 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19948 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19954 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19955 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19956 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19960 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19961 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19962 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19970 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20022 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20046 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20103 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20133 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20164 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20188 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20195 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20250 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20257 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20468 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20487 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20530 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20533 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20534 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20536 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20540 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20546 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20661 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20709 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20729 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20864 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20877 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20934 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21055 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21220 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21263 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21463 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21484 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21486 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21497 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21516 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21547 | 1 | — | 0310-3d-plot-3.js |
| pp | 21549 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21552 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21559 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21569 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21576 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21614 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21654 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21662 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21669 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21699 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21701 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21708 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21725 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21739 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21814 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21929 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21999 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22028 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22081 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22106 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22165 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22177 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22429 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22433 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23216 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23229 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23250 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23281 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23501 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23502 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23504 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23513 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23514 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23516 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23519 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23520 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23526 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23537 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23538 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23551 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23584 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23596 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23616 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23639 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23663 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23684 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23699 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23719 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23744 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23754 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23777 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23806 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24330 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24336 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24338 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24357 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24415 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24419 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24425 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24433 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24445 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24647 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24650 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24653 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24654 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24655 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24681 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24688 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24700 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24709 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24729 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24752 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24758 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24762 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24781 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24819 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24863 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24897 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24899 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24900 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24906 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24908 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24920 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24933 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24945 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24956 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24975 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24988 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25010 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25017 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25029 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25034 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25079 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25107 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25122 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25159 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25227 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25438 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25463 | 14 | — | 0380-user-definitions.js |
| noteNames | 25478 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25494 | 26 | — | 0380-user-definitions.js |
| renameDef | 25524 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25533 | 1 | — | 0380-user-definitions.js |
| openDefs | 25534 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25681 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25689 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25708 | 9 | — | 0390-exchange-rates.js |
| openRates | 25717 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25751 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25761 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25762 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25771 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25782 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25792 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25836 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25857 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25869 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25882 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25895 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25896 | 28 | — | 0400-history-search-selection.js |
| selKey | 25929 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25930 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25954 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25979 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25987 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26015 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26023 | 12 | — | 0400-history-search-selection.js |
| selMore | 26035 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26108 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26113 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26125 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26126 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26142 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26151 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26176 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26201 | 12 | — | 0410-memory-keys.js |
| showMemory | 26213 | 6 | — | 0410-memory-keys.js |
| memOp | 26225 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26242 | 3 | — | 0410-memory-keys.js |
| memAdd | 26245 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26295 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26312 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26322 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26328 | 5 | — | 0420-what-is-new.js |
| closeNews | 26335 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26336 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26381 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26404 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26405 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26408 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26419 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26421 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26450 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26460 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26465 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26474 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26524 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26526 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26542 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26551 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26560 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26578 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26600 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26618 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26627 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26644 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26647 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26653 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26662 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26672 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26683 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26706 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26727 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26728 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26742 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26748 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26754 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26769 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26873 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26880 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26908 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26914 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26923 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26930 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26939 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26944 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26949 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26950 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26951 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26960 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26965 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26976 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26983 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27007 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27010 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27027 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27058 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27065 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27068 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27071 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27075 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27086 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27105 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27323 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27341 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27343 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27351 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27354 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27363 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27370 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27377 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27405 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27406 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27410 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27422 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27436 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27498 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27531 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27620 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27633 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27666 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27729 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27731 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27767 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27774 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27776 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27777 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27779 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27779 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27780 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27782 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27784 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27785 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27788 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27792 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27792 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27794 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27795 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27796 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27798 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27800 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27813 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27819 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27822 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27823 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27827 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27888 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27898 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27908 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28011 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28086 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28136 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28209 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28249 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28254 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28260 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28318 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28325 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28327 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28347 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28348 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28349 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28351 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28354 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28355 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28401 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28416 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28420 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28426 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28432 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28478 | 1 | — | 0450-conversion.js |
| fuelFrom | 28479 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28482 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28501 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28503 | 5 | — | 0460-statistics-1.js |
| statNum | 28509 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28524 | 5 | — | 0460-statistics-1.js |
| statVal | 28533 | 4 | — | 0460-statistics-1.js |
| statPlain | 28545 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28556 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28568 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28580 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28593 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28600 | 4 | — | 0460-statistics-1.js |
| statMedian | 28610 | 1 | — | 0460-statistics-1.js |
| statSum | 28614 | 5 | — | 0460-statistics-1.js |
| statOne | 28620 | 17 | — | 0460-statistics-1.js |
| allSame | 28640 | 1 | — | 0460-statistics-1.js |
| statLine | 28643 | 17 | — | 0460-statistics-1.js |
| statR2 | 28662 | 10 | — | 0460-statistics-1.js |
| statModels | 28673 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28792 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28802 | 14 | — | 0460-statistics-1.js |
| slipKey | 28844 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28846 | 155 | — | 0460-statistics-1.js |
| importDecode | 29016 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29033 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29054 | 7 | — | 0460-statistics-1.js |
| importParse | 29062 | 33 | — | 0460-statistics-1.js |
| importFailText | 29095 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29106 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29121 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29196 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29220 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29226 | 2 | — | 0460-statistics-1.js |
| noteWord | 29229 | 1 | — | 0460-statistics-1.js |
| noteUses | 29231 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29245 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29908 | 9 | — | 0460-statistics-1.js |
| DISTS | 29918 | 7 | — | 0460-statistics-1.js |
| distCheck | 29927 | 7 | — | 0460-statistics-1.js |
| distPdf | 29935 | 14 | — | 0460-statistics-1.js |
| distMoments | 29970 | 7 | — | 0470-statistics-2.js |
| distRange | 29977 | 8 | — | 0470-statistics-2.js |
| distExpr | 29991 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30008 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30051 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30079 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30095 | 8 | — | 0470-statistics-2.js |
| tickNum | 30103 | 1 | — | 0470-statistics-2.js |
| binStep | 30107 | 10 | — | 0470-statistics-2.js |
| statPoly | 30118 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30139 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30141 | 1 | — | 0470-statistics-2.js |
| statsNow | 30147 | 1 | — | 0470-statistics-2.js |
| statsWith | 30154 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30166 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30189 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30203 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30940 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31305 | 1 | — | 0480-tools-1.js |
| toolMatches | 31306 | 6 | — | 0480-tools-1.js |
| toolTexts | 31317 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31330 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31339 | 4 | — | 0480-tools-1.js |
| toolMoment | 31348 | 1 | — | 0480-tools-1.js |
| toolCopy | 31349 | 1 | — | 0480-tools-1.js |
| toolKeep | 31350 | 1 | — | 0480-tools-1.js |
| toolMemo | 31352 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31353 | 1 | — | 0480-tools-1.js |
| itApi | 31354 | 8 | — | 0480-tools-1.js |
| loadCAD | 31363 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31369 | 4 | — | 0480-tools-1.js |
| cadApi | 31373 | 12 | — | 0480-tools-1.js |
| openCAD | 31385 | 4 | — | 0480-tools-1.js |
| pickCad | 31391 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31416 | 8 | — | 0480-tools-1.js |
| cadArrived | 31424 | 26 | — | 0480-tools-1.js |
| loadAR | 31451 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31454 | 4 | — | 0480-tools-1.js |
| arApi | 31460 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31467 | 3 | — | 0480-tools-1.js |
| loadTech | 31473 | 4 | — | 0480-tools-1.js |
| jsonOf | 31477 | 1 | — | 0480-tools-1.js |
| techApi | 31478 | 23 | — | 0480-tools-1.js |
| openTech | 31501 | 3 | — | 0480-tools-1.js |
| addToolLine | 31506 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31519 | 1 | — | 0480-tools-1.js |
| itKindOf | 31524 | 15 | — | 0480-tools-1.js |
| itWork | 31539 | 4 | — | 0480-tools-1.js |
| itPreview | 31544 | 8 | — | 0480-tools-1.js |
| itCommit | 31553 | 8 | — | 0480-tools-1.js |
| updateItBand | 31564 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31580 | 3 | — | 0480-tools-1.js |
| useTool | 31583 | 11 | — | 0480-tools-1.js |
| toolRow | 31594 | 5 | — | 0480-tools-1.js |
| openTools | 31599 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31665 | 2 | — | 0480-tools-1.js |
| PV | 31668 | 23 | — | 0480-tools-1.js |
| PHYS | 31693 | 144 | — | 0480-tools-1.js |
| sigDigits | 31838 | 8 | — | 0480-tools-1.js |
| sigRound | 31848 | 13 | — | 0480-tools-1.js |
| unitShow | 31862 | 1 | — | 0480-tools-1.js |
| supNum | 31863 | 1 | — | 0480-tools-1.js |
| unitDim | 31866 | 8 | — | 0480-tools-1.js |
| physValue | 31876 | 11 | — | 0480-tools-1.js |
| physParse | 31888 | 6 | — | 0480-tools-1.js |
| physSolve | 31895 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31935 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32136 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32137 | 1 | — | 0480-tools-1.js |
| prRng | 32140 | 5 | — | 0480-tools-1.js |
| prGcd | 32145 | 1 | — | 0480-tools-1.js |
| prQ | 32146 | 1 | — | 0480-tools-1.js |
| prQtext | 32147 | 1 | — | 0480-tools-1.js |
| prPoly | 32150 | 9 | — | 0480-tools-1.js |
| prMake | 32160 | 75 | — | 0480-tools-1.js |
| prSteps | 32236 | 1 | — | 0480-tools-1.js |
| prAsk | 32237 | 6 | — | 0480-tools-1.js |
| prAnswer | 32244 | 8 | — | 0480-tools-1.js |
| prParts | 32253 | 7 | — | 0480-tools-1.js |
| prJudge | 32261 | 23 | — | 0480-tools-1.js |
| prHint | 32285 | 11 | — | 0480-tools-1.js |
| prRedo | 32296 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32297 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32298 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32302 | 2 | — | 0480-tools-1.js |
| prIsIT | 32304 | 1 | — | 0480-tools-1.js |
| prSub | 32305 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32306 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32307 | 76 | — | 0480-tools-1.js |
| prAskIT | 32383 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32409 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32421 | 18 | — | 0480-tools-1.js |
| prHintIT | 32440 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32468 | 32 | — | 0480-tools-1.js |
| itGoName | 32616 | 6 | — | 0490-tools-2.js |
| itGo | 32622 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32627 | 23 | — | 0490-tools-2.js |
| openITIndex | 32650 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32664 | 13 | — | 0490-tools-2.js |
| prPrint | 32677 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32687 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32797 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32881 | 1 | — | 0490-tools-2.js |
| cardOf | 32890 | 1 | — | 0490-tools-2.js |
| levelName | 32891 | 1 | — | 0490-tools-2.js |
| openLearn | 32892 | 30 | — | 0490-tools-2.js |
| cardGraph | 32923 | 34 | — | 0490-tools-2.js |
| cardExample | 32960 | 18 | — | 0490-tools-2.js |
| cardSection | 32978 | 1 | — | 0490-tools-2.js |
| symLearned | 32995 | 1 | — | 0490-tools-2.js |
| symDictInto | 32996 | 26 | — | 0490-tools-2.js |
| symExample | 33024 | 5 | — | 0490-tools-2.js |
| symSlider | 33030 | 25 | — | 0490-tools-2.js |
| openSymCard | 33056 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33083 | 33 | — | 0490-tools-2.js |
| openCard | 33117 | 34 | — | 0490-tools-2.js |
| autoArgs | 33152 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33162 | 27 | — | 0490-tools-2.js |
| keyWhere | 33193 | 8 | — | 0490-tools-2.js |
| howShown | 33201 | 1 | — | 0490-tools-2.js |
| howGo | 33202 | 1 | — | 0490-tools-2.js |
| howRow | 33203 | 9 | — | 0490-tools-2.js |
| cardForLine | 33213 | 24 | — | 0490-tools-2.js |
| cardKeys | 33238 | 1 | — | 0490-tools-2.js |
| cardHow | 33243 | 7 | — | 0490-tools-2.js |
| lsE | 33251 | 1 | — | 0490-tools-2.js |
| lsS | 33252 | 1 | — | 0490-tools-2.js |
| lessonFill | 33263 | 10 | — | 0490-tools-2.js |
| prHow | 33274 | 1 | — | 0490-tools-2.js |
| unitSheet | 33277 | 10 | — | 0490-tools-2.js |
| newestLine | 33290 | 1 | — | 0490-tools-2.js |
| openToolId | 33291 | 1 | — | 0490-tools-2.js |
| open3dTry | 33292 | 7 | — | 0490-tools-2.js |
| needLine | 33299 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33300 | 36 | — | 0490-tools-2.js |
| openAppCard | 33336 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33355 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33360 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33368 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33380 | 8 | — | 0500-lists.js |
| openLists | 33388 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33398 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33457 | 2 | — | 0510-result-actions.js |
| copyActs | 33459 | 1 | — | 0510-result-actions.js |
| valueSheet | 33460 | 6 | — | 0510-result-actions.js |
| resultSheet | 33468 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33482 | 7 | — | 0510-result-actions.js |
| keepResult | 33494 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33661 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33863 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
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
| undoAfterFailure | 35209 | 7 | — | 0570-back-pause.js |
| resetAll | 35216 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35246 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35252 | 10 | — | 0570-back-pause.js |
| resetUndo | 35262 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35322 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35331 | 4 | — | 0570-back-pause.js |
| plainObj | 35335 | 1 | — | 0570-back-pause.js |
| keptInner | 35337 | 1 | — | 0570-back-pause.js |
| nameOk | 35339 | 1 | — | 0570-back-pause.js |
| textOk | 35340 | 1 | — | 0570-back-pause.js |
| defVarOk | 35341 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35342 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35345 | 2 | — | 0570-back-pause.js |
| backupValue | 35348 | 53 | — | 0570-back-pause.js |
| backupCheck | 35404 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35453 | 4 | — | 0570-back-pause.js |
| utf8Size | 35478 | 10 | — | 0570-back-pause.js |
| megabytes | 35488 | 1 | — | 0570-back-pause.js |
| groupedInt | 35489 | 1 | — | 0570-back-pause.js |
| backupOver | 35491 | 35 | — | 0570-back-pause.js |
| backupData | 35527 | 23 | — | 0570-back-pause.js |
| backupExport | 35550 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35587 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35601 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35619 | 13 | — | 0570-back-pause.js |
| backupArrived | 35633 | 7 | — | 0570-back-pause.js |
| backupSheet | 35641 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35671 | 12 | — | 0570-back-pause.js |
| backupApply | 35683 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35731 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35732 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35765 | 3 | — | 0580-boot.js |
| activeSkin | 35768 | 1 | — | 0580-boot.js |
| skinFace | 35770 | 6 | — | 0580-boot.js |
| openSettingAt | 35777 | 8 | — | 0580-boot.js |
| openThemes | 35786 | 5 | — | 0580-boot.js |
| closeSkinTip | 35796 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35797 | 21 | skinTip | 0580-boot.js |
| tellBars | 35821 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35831 | 7 | — | 0580-boot.js |
| addKeyHint | 35839 | 4 | — | 0580-boot.js |
| syncKeyHints | 35843 | 6 | — | 0580-boot.js |
| fitKeyHints | 35851 | 13 | — | 0580-boot.js |
| applyTheme | 35865 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35896 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35920 | 20 | — | 0580-boot.js |
| chooseLanguage | 35943 | 5 | — | 0580-boot.js |
| langAutoLabel | 35949 | 5 | — | 0580-boot.js |
| langAutoNote | 35954 | 1 | — | 0580-boot.js |
| setLanguage | 35955 | 25 | — | 0580-boot.js |
| boot | 36004 | 28 | — | 0580-boot.js |
| startupMark | 36037 | 8 | — | 0580-boot.js |
| startEngine | 36045 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
