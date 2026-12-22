# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,306、ページの関数の一番上の関数 1,589、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22566 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30361 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29396 | 665 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23951 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22310 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5113 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27255 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25377 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16129 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33820 | 202 | settings | 0520-settings.js |
| openPlot | 13252 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21396 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24595 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32094 | 193 | tools | 0480-tools-1.js |
| openWhole | 8746 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18716 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20390 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19481 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16352 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21188 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31098 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28996 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11036 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25684 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31852 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16917 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15874 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15629 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13929 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20862 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11198 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1545 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2536 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27488 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1417 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10486 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1552 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2042 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2277 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25857 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7886 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2501 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25985 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29269 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1549 | 46 | 2 | keepLine, releaseKept |
| histSel | 1525 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1554 | 7 | 2 | liveCell, liveCellOff |
| page | 1836 | 7 | 2 | setPage, settingsChanged |
| sugData | 12109 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35934 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1525 | 4 | 2 | closeNews, showNews |
| memory | 1527 | 4 | 2 | memAdd, memOp |
| fromBand | 1555 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 494 | 3 | 2 | ansAgain, ansBack |
| committing | 5090 | 3 | 2 | commit, commitWork |
| stopping | 5090 | 3 | 2 | commit, commitWork |
| skinTip | 35999 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1525 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1554 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1625 | 2 | 2 | autoFold, foldKeys |
| refitT | 650 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 731 | 1 | 2 | openSettings, saveSettings |
| livePending | 1553 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5090 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11569 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12109 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34637 | 1 | 2 | clearHistImport, importHistory |
| S | 699 | 79 | 1 | openSettings |
| NF | 770 | 45 | 1 | applyNumFmt |
| commaMode | 770 | 36 | 1 | applyNumFmt |
| engineReady | 3104 | 11 | 1 | startEngine |
| ansNos | 1434 | 8 | 1 | setAnsNos |
| PRO | 993 | 6 | 1 | proChanged |
| keysFolded | 2086 | 6 | 1 | foldKeys |
| dualKeys | 2042 | 5 | 1 | applyDualKeys |
| histTouching | 1568 | 4 | 1 | histTouchEnd |
| rpnKeys | 1995 | 4 | 1 | buildKeypad |
| digitsSeen | 26700 | 4 | 1 | digitsMark |
| histReveal | 1558 | 3 | 1 | revealHistLine |
| pinch | 1685 | 3 | 1 | bindPinch |
| engineName | 34150 | 3 | 1 | startEngine |
| toastTimer | 331 | 2 | 1 | toast |
| ansFromPage | 504 | 2 | 1 | setAnsFromPage |
| liveRes | 1553 | 2 | 1 | showPreview |
| progEl | 2214 | 2 | 1 | progBand |
| previewTimer | 3104 | 2 | 1 | exprChanged |
| busyTimer | 5090 | 2 | 1 | commitWork |
| flashTimer | 5384 | 2 | 1 | flashRecorded |
| heldTimer | 346 | 1 | 1 | heldNote |
| fitScales | 650 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 316 | 1 | — | 0020-helpers.js |
| trf | 319 | 1 | — | 0020-helpers.js |
| debounce | 324 | 1 | — | 0020-helpers.js |
| vibrate | 325 | 1 | — | 0020-helpers.js |
| own | 329 | 1 | — | 0020-helpers.js |
| toast | 334 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 347 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 352 | 4 | — | 0020-helpers.js |
| copyText | 358 | 4 | — | 0020-helpers.js |
| openUrl | 362 | 4 | — | 0020-helpers.js |
| manualLang | 376 | 1 | — | 0020-helpers.js |
| manualUrl | 377 | 1 | — | 0020-helpers.js |
| manualPdf | 378 | 1 | — | 0020-helpers.js |
| loadManual | 379 | 11 | — | 0020-helpers.js |
| openManualWeb | 391 | 4 | — | 0020-helpers.js |
| openManual | 396 | 13 | — | 0020-helpers.js |
| renderManual | 409 | 32 | — | 0020-helpers.js |
| manualGo | 441 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 510 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 628 | 1 | — | 0040-settings.js |
| clampText | 629 | 1 | — | 0040-settings.js |
| textFactor | 630 | 1 | — | 0040-settings.js |
| textScale | 631 | 1 | — | 0040-settings.js |
| histScale | 632 | 1 | — | 0040-settings.js |
| wrapMode | 640 | 1 | — | 0040-settings.js |
| wrapChars | 641 | 1 | — | 0040-settings.js |
| applyWrap | 642 | 5 | — | 0040-settings.js |
| applyTextSize | 651 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 667 | 5 | refitT | 0040-settings.js |
| setTextFactor | 674 | 8 | — | 0040-settings.js |
| saveSettings | 732 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 752 | 4 | — | 0050-number-format.js |
| localeFormat | 759 | 11 | — | 0050-number-format.js |
| groupLike | 777 | 14 | — | 0050-number-format.js |
| applyNumFmt | 792 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 814 | 13 | — | 0050-number-format.js |
| isDigit | 827 | 1 | — | 0050-number-format.js |
| ungroupDots | 833 | 4 | — | 0050-number-format.js |
| toInternal | 837 | 10 | — | 0050-number-format.js |
| toDisplay | 848 | 8 | — | 0050-number-format.js |
| mathSource | 872 | 13 | — | 0050-number-format.js |
| commaMath | 886 | 17 | — | 0050-number-format.js |
| decSign | 904 | 1 | — | 0050-number-format.js |
| digitSpaces | 916 | 21 | — | 0050-number-format.js |
| groupedRun | 940 | 11 | — | 0050-number-format.js |
| formatProblem | 952 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 994 | 8 | — | 0060-pro.js |
| proOffered | 1002 | 1 | — | 0060-pro.js |
| hasPro | 1003 | 1 | — | 0060-pro.js |
| proGate | 1074 | 6 | — | 0060-pro.js |
| maxPrecision | 1080 | 1 | — | 0060-pro.js |
| try3dLeft | 1090 | 4 | — | 0060-pro.js |
| can3d | 1094 | 1 | — | 0060-pro.js |
| may3d | 1096 | 1 | — | 0060-pro.js |
| open3dOk | 1098 | 6 | — | 0060-pro.js |
| startTry3d | 1104 | 6 | — | 0060-pro.js |
| endTry3d | 1111 | 7 | — | 0060-pro.js |
| showTry3d | 1118 | 1 | — | 0060-pro.js |
| trycadLeft | 1123 | 1 | — | 0060-pro.js |
| trycadMark | 1127 | 1 | — | 0060-pro.js |
| trycadWasOn | 1128 | 1 | — | 0060-pro.js |
| cadOk | 1129 | 12 | — | 0060-pro.js |
| endTrycad | 1141 | 6 | — | 0060-pro.js |
| left3d | 1149 | 6 | — | 0060-pro.js |
| reviewApi | 1179 | 4 | — | 0060-pro.js |
| reviewRec | 1183 | 1 | — | 0060-pro.js |
| installTime | 1191 | 6 | — | 0060-pro.js |
| reviewWhy | 1198 | 22 | — | 0060-pro.js |
| reviewMoment | 1221 | 6 | — | 0060-pro.js |
| askReview | 1227 | 6 | — | 0060-pro.js |
| reviewNote | 1233 | 1 | — | 0060-pro.js |
| noteUse | 1239 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1244 | 9 | — | 0060-pro.js |
| reviewDone | 1254 | 7 | — | 0060-pro.js |
| decimalsOnly | 1268 | 1 | — | 0060-pro.js |
| optsFor | 1269 | 4 | — | 0060-pro.js |
| addNotes | 1276 | 4 | — | 0060-pro.js |
| exactBeside | 1283 | 4 | — | 0060-pro.js |
| plainerForms | 1287 | 16 | — | 0060-pro.js |
| engineOpts | 1303 | 7 | — | 0060-pro.js |
| timeLimit | 1324 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1342 | 14 | — | 0070-history.js |
| histLineCheck | 1382 | 16 | — | 0070-history.js |
| validAnsNo | 1398 | 1 | — | 0070-history.js |
| histNoOf | 1416 | 1 | — | 0070-history.js |
| numberLines | 1419 | 6 | histNo | 0070-history.js |
| ansSkip | 1433 | 1 | — | 0070-history.js |
| setAnsNos | 1442 | 4 | ansNos | 0070-history.js |
| ansOf | 1448 | 13 | — | 0070-history.js |
| ansFollowHistory | 1463 | 12 | — | 0070-history.js |
| ansNowIndex | 1476 | 6 | — | 0070-history.js |
| toAsk | 1497 | 1 | — | 0070-history.js |
| askUses | 1498 | 16 | — | 0070-history.js |
| saveHistoryNow | 1515 | 1 | — | 0070-history.js |
| trimHistory | 1518 | 6 | — | 0070-history.js |
| clip | 1530 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1579 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1585 | 1 | — | 0080-elements-1.js |
| histUser | 1586 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1587 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1613 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1628 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1639 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1661 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1667 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1686 | 1 | — | 0080-elements-1.js |
| pinchApply | 1689 | 9 | — | 0080-elements-1.js |
| freezeLong | 1702 | 9 | — | 0080-elements-1.js |
| thawLong | 1711 | 1 | — | 0080-elements-1.js |
| bindPinch | 1712 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1822 | 1 | — | 0080-elements-1.js |
| makeKey | 1861 | 44 | — | 0080-elements-1.js |
| bindPress | 1908 | 26 | — | 0080-elements-1.js |
| openVarPop | 1937 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1951 | 1 | — | 0080-elements-1.js |
| symPage | 1955 | 23 | — | 0080-elements-1.js |
| symFields | 1979 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1996 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2044 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2067 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2068 | 12 | — | 0080-elements-1.js |
| foldKeys | 2087 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2103 | 35 | — | 0080-elements-1.js |
| setPage | 2138 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2151 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2164 | 9 | — | 0080-elements-1.js |
| progOn | 2184 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2185 | 4 | — | 0080-elements-1.js |
| progType | 2190 | 7 | — | 0080-elements-1.js |
| progInt | 2198 | 5 | — | 0080-elements-1.js |
| progParts | 2203 | 11 | — | 0080-elements-1.js |
| progBand | 2215 | 10 | progEl | 0080-elements-1.js |
| progSave | 2225 | 1 | — | 0080-elements-1.js |
| rpnClean | 2241 | 9 | — | 0080-elements-1.js |
| rpnItem | 2251 | 8 | — | 0080-elements-1.js |
| rpnLine | 2260 | 1 | — | 0080-elements-1.js |
| rpnFill | 2262 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2269 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2276 | 1 | — | 0080-elements-1.js |
| rpnSave | 2278 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2279 | 1 | — | 0080-elements-1.js |
| rpnKey | 2283 | 7 | — | 0080-elements-1.js |
| rpnArg | 2293 | 14 | — | 0080-elements-1.js |
| rpnWork | 2310 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2320 | 1 | — | 0080-elements-1.js |
| rpnTake | 2321 | 15 | — | 0080-elements-1.js |
| rpnOp | 2336 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2361 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2372 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2383 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2389 | 7 | — | 0080-elements-1.js |
| rpnShown | 2400 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2413 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2444 | 6 | — | 0080-elements-1.js |
| progRefresh | 2451 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2456 | 37 | — | 0080-elements-1.js |
| offerUndo | 2502 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2507 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2525 | 8 | — | 0080-elements-1.js |
| tgt | 2537 | 1 | — | 0080-elements-1.js |
| targetChanged | 2538 | 1 | — | 0080-elements-1.js |
| boxSelected | 2540 | 1 | — | 0080-elements-1.js |
| insert | 2541 | 32 | — | 0080-elements-1.js |
| naturalKey | 2578 | 17 | — | 0080-elements-1.js |
| naturalMove | 2597 | 11 | — | 0080-elements-1.js |
| mlOn | 2615 | 1 | — | 0080-elements-1.js |
| mlLoad | 2616 | 10 | — | 0080-elements-1.js |
| mlSetup | 2627 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2656 | 1 | — | 0080-elements-1.js |
| mlFromField | 2659 | 12 | — | 0080-elements-1.js |
| mlChanged | 2672 | 12 | — | 0080-elements-1.js |
| mlTidy | 2687 | 5 | — | 0080-elements-1.js |
| mlWords | 2693 | 5 | — | 0080-elements-1.js |
| mlTeX | 2703 | 15 | — | 0080-elements-1.js |
| mlInsert | 2719 | 11 | — | 0080-elements-1.js |
| mlAction | 2731 | 9 | — | 0080-elements-1.js |
| action | 2740 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2830 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2948 | 14 | — | 0080-elements-1.js |
| autosize | 2962 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2984 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2991 | 15 | — | 0080-elements-1.js |
| revealX | 3006 | 15 | — | 0080-elements-1.js |
| focusExpr | 3021 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3039 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3071 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3087 | 7 | — | 0090-elements-2.js |
| normalizeField | 3094 | 7 | — | 0090-elements-2.js |
| noteField | 3111 | 9 | — | 0090-elements-2.js |
| stepField | 3120 | 13 | — | 0090-elements-2.js |
| syncTyping | 3135 | 1 | — | 0090-elements-2.js |
| exprChanged | 3136 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3157 | 1 | — | 0090-elements-2.js |
| updateMathView | 3161 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3191 | 8 | — | 0090-elements-2.js |
| mathMarks | 3202 | 9 | — | 0090-elements-2.js |
| naturalSource | 3214 | 8 | — | 0090-elements-2.js |
| revealAt | 3222 | 10 | — | 0090-elements-2.js |
| revealIn | 3233 | 5 | — | 0090-elements-2.js |
| inputNotes | 3271 | 86 | — | 0090-elements-2.js |
| withNotes | 3358 | 10 | — | 0090-elements-2.js |
| previewFor | 3370 | 25 | — | 0090-elements-2.js |
| previewAnswer | 3396 | 9 | — | 0090-elements-2.js |
| previewRefs | 3408 | 9 | — | 0090-elements-2.js |
| runPreview | 3417 | 29 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3452 | 16 | — | 0090-elements-2.js |
| shownText | 3469 | 6 | — | 0090-elements-2.js |
| displayResult | 3475 | 6 | — | 0090-elements-2.js |
| copyResultText | 3483 | 5 | — | 0090-elements-2.js |
| latexOf | 3491 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3525 | 20 | — | 0090-elements-2.js |
| ungroupText | 3547 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3553 | 4 | — | 0090-elements-2.js |
| resultText | 3557 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3568 | 40 | — | 0090-elements-2.js |
| supText | 3621 | 1 | — | 0090-elements-2.js |
| topApprox | 3623 | 13 | — | 0090-elements-2.js |
| resultLines | 3637 | 7 | — | 0090-elements-2.js |
| hasUnits | 3645 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3650 | 7 | — | 0090-elements-2.js |
| numberNodes | 3660 | 41 | — | 0090-elements-2.js |
| plainInto | 3702 | 13 | — | 0090-elements-2.js |
| groupText | 3721 | 14 | — | 0090-elements-2.js |
| mathWords | 3739 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3803 | 8 | — | 0090-elements-2.js |
| mjLoad | 3817 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3837 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3874 | 7 | — | 0090-elements-2.js |
| showResult | 3881 | 20 | — | 0090-elements-2.js |
| showReply | 3901 | 1 | — | 0090-elements-2.js |
| fitLines | 3904 | 27 | — | 0090-elements-2.js |
| mathResult | 3937 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4078 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4079 | 6 | — | 0090-elements-2.js |
| endsOpen | 4086 | 1 | — | 0090-elements-2.js |
| localMessage | 4087 | 13 | — | 0090-elements-2.js |
| sayable | 4108 | 1 | — | 0090-elements-2.js |
| POLE | 4109 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4110 | 1 | — | 0090-elements-2.js |
| typedCall | 4112 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4123 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4136 | 1 | — | 0100-giac-1.js |
| casKind | 4137 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4156 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4168 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4178 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4188 | 10 | — | 0100-giac-1.js |
| casHint | 4199 | 13 | — | 0100-giac-1.js |
| casLoad | 4215 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4219 | 9 | — | 0100-giac-1.js |
| casFailText | 4230 | 1 | — | 0100-giac-1.js |
| casPlain | 4237 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4238 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4243 | 6 | — | 0100-giac-1.js |
| casSame | 4251 | 5 | — | 0100-giac-1.js |
| casNum | 4272 | 6 | — | 0100-giac-1.js |
| casClose | 4280 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4285 | 1 | — | 0100-giac-1.js |
| listOf | 4286 | 1 | — | 0100-giac-1.js |
| casCheck | 4287 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4395 | 5 | — | 0100-giac-1.js |
| casDefinite | 4405 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4457 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4489 | 23 | — | 0100-giac-1.js |
| topSplit | 4513 | 9 | — | 0100-giac-1.js |
| casAngled | 4528 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4534 | 12 | — | 0100-giac-1.js |
| casTry | 4546 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4681 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4700 | 65 | — | 0100-giac-1.js |
| topArgs | 4766 | 10 | — | 0100-giac-1.js |
| engineForm | 4780 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4781 | 77 | — | 0100-giac-1.js |
| exactAgain | 4869 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4880 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4917 | 15 | — | 0100-giac-1.js |
| quantityName | 4932 | 1 | — | 0100-giac-1.js |
| dimText | 4934 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4946 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4951 | 25 | — | 0100-giac-1.js |
| showPreview | 4984 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4996 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4997 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4998 | 36 | — | 0100-giac-1.js |
| inchHint | 5037 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5048 | 1 | — | 0100-giac-1.js |
| symbolNote | 5051 | 20 | — | 0100-giac-1.js |
| inchNote | 5071 | 11 | — | 0100-giac-1.js |
| cutMessage | 5083 | 6 | — | 0100-giac-1.js |
| commit | 5101 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5113 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5378 | 1 | — | 0100-giac-1.js |
| keptStale | 5379 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5381 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5385 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5392 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5436 | 19 | — | 0100-giac-1.js |
| releaseKept | 5457 | 31 | kept | 0100-giac-1.js |
| keptCut | 5493 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5541 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5564 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5574 | 16 | — | 0100-giac-1.js |
| definitionMade | 5590 | 27 | — | 0100-giac-1.js |
| setInput | 5617 | 8 | — | 0100-giac-1.js |
| hasAns | 5631 | 1 | — | 0110-giac-2.js |
| ansResolved | 5632 | 13 | — | 0110-giac-2.js |
| ansAgain | 5650 | 22 | ansLater | 0110-giac-2.js |
| announce | 5695 | 7 | — | 0110-giac-2.js |
| formBoxes | 5728 | 1 | — | 0110-giac-2.js |
| cfRow | 5730 | 1 | — | 0110-giac-2.js |
| cfCol | 5731 | 1 | — | 0110-giac-2.js |
| cfOp | 5732 | 1 | — | 0110-giac-2.js |
| cfBig | 5733 | 1 | — | 0110-giac-2.js |
| cfT | 5734 | 1 | — | 0110-giac-2.js |
| cfLbl | 5735 | 1 | — | 0110-giac-2.js |
| textWidth | 5835 | 1 | — | 0110-giac-2.js |
| cfTeX | 5837 | 1 | — | 0110-giac-2.js |
| renderTeX | 5838 | 4 | — | 0110-giac-2.js |
| scanBox | 5846 | 11 | — | 0110-giac-2.js |
| boxText | 5858 | 5 | — | 0110-giac-2.js |
| isName | 5863 | 1 | — | 0110-giac-2.js |
| asUnknown | 5866 | 5 | — | 0110-giac-2.js |
| formUnknown | 5874 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5876 | 9 | — | 0110-giac-2.js |
| formVar | 5886 | 5 | — | 0110-giac-2.js |
| formValue | 5891 | 10 | — | 0110-giac-2.js |
| eqNames | 5902 | 4 | — | 0110-giac-2.js |
| countEq | 5906 | 1 | — | 0110-giac-2.js |
| formProblems | 5908 | 36 | — | 0110-giac-2.js |
| formMissing | 5945 | 9 | — | 0110-giac-2.js |
| openForm | 5955 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6078 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6140 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6164 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6214 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6218 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6253 | 7 | — | 0110-giac-2.js |
| showCellPos | 6260 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6265 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6293 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6303 | 1 | — | 0110-giac-2.js |
| buildEquations | 6304 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6338 | 2 | — | 0110-giac-2.js |
| removeEquation | 6340 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6351 | 6 | — | 0110-giac-2.js |
| eqSide | 6358 | 5 | — | 0110-giac-2.js |
| solveExpr | 6363 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6377 | 4 | — | 0110-giac-2.js |
| closeForm | 6381 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6393 | 4 | — | 0110-giac-2.js |
| focusBox | 6400 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6409 | 11 | — | 0110-giac-2.js |
| formEnter | 6423 | 17 | — | 0110-giac-2.js |
| formChanged | 6440 | 67 | — | 0110-giac-2.js |
| revealResult | 6511 | 14 | — | 0110-giac-2.js |
| formInsert | 6526 | 17 | — | 0110-giac-2.js |
| formCalculate | 6543 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6576 | 8 | — | 0110-giac-2.js |
| formRestore | 6584 | 8 | — | 0110-giac-2.js |
| formRemember | 6593 | 19 | — | 0110-giac-2.js |
| keepDraft | 6615 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6620 | 5 | — | 0110-giac-2.js |
| formStep | 6626 | 14 | — | 0110-giac-2.js |
| formClear | 6640 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6651 | 23 | — | 0110-giac-2.js |
| matrixCells | 6675 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6685 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6698 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6715 | 11 | — | 0110-giac-2.js |
| pasteValue | 6728 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6736 | 10 | — | 0110-giac-2.js |
| pastedValues | 6747 | 12 | — | 0110-giac-2.js |
| pasteText | 6761 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6767 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6834 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6843 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6872 | 27 | — | 0110-giac-2.js |
| parseBlock | 6899 | 17 | — | 0110-giac-2.js |
| formPaste | 6916 | 42 | — | 0110-giac-2.js |
| splitTop | 6960 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6971 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7014 | 8 | — | 0110-giac-2.js |
| hasX | 7028 | 1 | — | 0110-giac-2.js |
| hasVar | 7029 | 1 | — | 0110-giac-2.js |
| r6 | 7030 | 1 | — | 0110-giac-2.js |
| eqVars | 7031 | 4 | — | 0110-giac-2.js |
| formGraphable | 7035 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7055 | 11 | — | 0110-giac-2.js |
| around | 7066 | 1 | — | 0110-giac-2.js |
| pairText | 7067 | 1 | — | 0110-giac-2.js |
| formGraph | 7068 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7152 | 11 | — | 0120-giac-3.js |
| plotSystem | 7164 | 15 | — | 0120-giac-3.js |
| matrixRows | 7190 | 15 | — | 0120-giac-3.js |
| graphRoute | 7205 | 32 | — | 0120-giac-3.js |
| graphOf | 7237 | 23 | — | 0120-giac-3.js |
| graphLabel | 7261 | 2 | — | 0120-giac-3.js |
| plottable | 7268 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7277 | 1 | — | 0120-giac-3.js |
| beforeClose | 7279 | 4 | — | 0120-giac-3.js |
| selectBox | 7285 | 17 | — | 0120-giac-3.js |
| firstPart | 7304 | 5 | — | 0120-giac-3.js |
| referenceParts | 7322 | 1 | — | 0120-giac-3.js |
| referenceText | 7323 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7324 | 1 | — | 0120-giac-3.js |
| lineRefs | 7326 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7327 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7349 | 16 | — | 0120-giac-3.js |
| rowValue | 7370 | 7 | — | 0120-giac-3.js |
| insertText | 7380 | 7 | — | 0120-giac-3.js |
| wrapValue | 7387 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7401 | 7 | — | 0120-giac-3.js |
| roundHowText | 7409 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7415 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7440 | 4 | — | 0120-giac-3.js |
| halfUlp | 7445 | 5 | — | 0120-giac-3.js |
| keptValue | 7457 | 7 | — | 0120-giac-3.js |
| applyUnc | 7466 | 10 | — | 0120-giac-3.js |
| settlePM | 7480 | 1 | — | 0120-giac-3.js |
| settleUnc | 7485 | 21 | — | 0120-giac-3.js |
| pmRight | 7524 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7525 | 1 | — | 0120-giac-3.js |
| lossKind | 7526 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7541 | 1 | — | 0120-giac-3.js |
| lossFound | 7544 | 17 | — | 0120-giac-3.js |
| settleLoss | 7563 | 31 | — | 0120-giac-3.js |
| lossPreview | 7596 | 6 | — | 0120-giac-3.js |
| decParts | 7604 | 6 | — | 0120-giac-3.js |
| sigDigits | 7611 | 1 | — | 0120-giac-3.js |
| roundSig | 7613 | 12 | — | 0120-giac-3.js |
| decAgree | 7626 | 7 | — | 0120-giac-3.js |
| curPrecision | 7634 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7638 | 1 | — | 0120-giac-3.js |
| ansBack | 7654 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7673 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7676 | 1 | — | 0120-giac-3.js |
| bigTried | 7677 | 1 | — | 0120-giac-3.js |
| hpGet | 7678 | 1 | — | 0120-giac-3.js |
| selUnc | 7682 | 5 | — | 0120-giac-3.js |
| lineUsable | 7688 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7690 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7694 | 5 | — | 0120-giac-3.js |
| refApprox | 7700 | 10 | — | 0120-giac-3.js |
| refineRefs | 7714 | 30 | — | 0120-giac-3.js |
| lineAgain | 7749 | 1 | — | 0120-giac-3.js |
| bigExact | 7750 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7792 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7804 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7810 | 4 | — | 0120-giac-3.js |
| insertResult | 7815 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7853 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7862 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7864 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7870 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7871 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7879 | 1 | — | 0120-giac-3.js |
| renderHistory | 7887 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7926 | 4 | — | 0120-giac-3.js |
| drawOlder | 7930 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7945 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7949 | 12 | — | 0120-giac-3.js |
| historyItem | 7962 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8025 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8051 | 16 | — | 0120-giac-3.js |
| oneItems | 8073 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8074 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8075 | 11 | — | 0120-giac-3.js |
| oneLines | 8086 | 14 | — | 0120-giac-3.js |
| edgeFade | 8102 | 6 | — | 0120-giac-3.js |
| fadeSel | 8112 | 1 | — | 0120-giac-3.js |
| fadesIn | 8113 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8126 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8135 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8161 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8212 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8213 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8221 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8255 | 89 | — | 0120-giac-3.js |
| functionOfX | 8347 | 8 | — | 0120-giac-3.js |
| outerParens | 8356 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8375 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8434 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8444 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8454 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8467 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8471 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8483 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8495 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8498 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8518 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8524 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8525 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8532 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8561 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8562 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8566 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8586 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8699 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8746 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8935 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9000 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9032 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9052 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10164 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10176 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10199 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10202 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10206 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10223 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10227 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10228 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10240 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10251 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10313 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10352 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10470 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10512 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10519 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10520 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10533 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10534 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10535 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10541 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10567 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10575 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10641 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10683 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10692 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10701 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10710 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10720 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10734 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10750 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10755 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10767 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10768 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10769 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10771 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10774 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10781 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10793 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10794 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10796 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10805 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10808 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10819 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10820 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10837 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10852 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10866 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10867 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10869 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10916 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10934 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10942 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10963 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10964 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10975 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10988 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11022 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11036 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11190 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11199 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11217 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11226 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11247 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11253 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11274 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11280 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11290 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11305 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11337 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11342 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11381 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11410 | 17 | — | 0150-a-line-of-the.js |
| panel | 11429 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11474 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11541 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11549 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11570 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11575 | 14 | — | 0160-examples.js |
| runStarter | 11589 | 6 | nextOpts | 0160-examples.js |
| useExample | 11739 | 5 | — | 0160-examples.js |
| openExamples | 11744 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11778 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11813 | 7 | — | 0170-catalogs.js |
| catName | 11857 | 1 | — | 0170-catalogs.js |
| openCatalog | 11976 | 73 | — | 0170-catalogs.js |
| catalogRow | 12049 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12082 | 11 | — | 0170-catalogs.js |
| useItem | 12093 | 5 | — | 0170-catalogs.js |
| unitText | 12135 | 5 | — | 0170-catalogs.js |
| loadSugData | 12140 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12147 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12175 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12191 | 15 | — | 0170-catalogs.js |
| unitsIn | 12208 | 14 | — | 0170-catalogs.js |
| unitNote | 12222 | 1 | — | 0170-catalogs.js |
| conversionChips | 12224 | 13 | — | 0170-catalogs.js |
| nameChips | 12239 | 40 | — | 0170-catalogs.js |
| unitCategory | 12280 | 4 | — | 0170-catalogs.js |
| showSuggest | 12284 | 11 | — | 0170-catalogs.js |
| applySuggest | 12296 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12317 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12359 | 62 | — | 0170-catalogs.js |
| argContext | 12426 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12444 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12480 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12508 | 1 | — | 0180-plot.js |
| topParts | 12510 | 12 | — | 0180-plot.js |
| topEquals | 12523 | 9 | — | 0180-plot.js |
| lineItems | 12535 | 28 | — | 0180-plot.js |
| equal2dKey | 12567 | 1 | — | 0180-plot.js |
| equal2dFor | 12568 | 9 | — | 0180-plot.js |
| plotItems | 12577 | 7 | — | 0180-plot.js |
| itemDefines | 12587 | 1 | — | 0180-plot.js |
| boxKind | 12601 | 1 | — | 0180-plot.js |
| tRange | 12603 | 1 | — | 0180-plot.js |
| sampleCurve | 12605 | 27 | — | 0180-plot.js |
| marchCells | 12634 | 48 | — | 0180-plot.js |
| gridAxis | 12682 | 1 | — | 0180-plot.js |
| computeImplicit | 12684 | 50 | — | 0180-plot.js |
| implicitWindow | 12735 | 8 | — | 0180-plot.js |
| shownExpr | 12746 | 1 | — | 0180-plot.js |
| setItems | 12747 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12787 | 1 | — | 0190-sliders.js |
| sliderLetters | 12789 | 13 | — | 0190-sliders.js |
| withSliders | 12803 | 4 | — | 0190-sliders.js |
| sliderOf | 12810 | 9 | — | 0190-sliders.js |
| sliderSet | 12819 | 5 | — | 0190-sliders.js |
| sliderNum | 12825 | 5 | — | 0190-sliders.js |
| sliderValues | 12830 | 5 | — | 0190-sliders.js |
| sliderShown | 12835 | 1 | — | 0190-sliders.js |
| sliderBox | 12838 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12964 | 22 | — | 0190-sliders.js |
| sliderGif | 12988 | 39 | — | 0190-sliders.js |
| frameWithBand | 13028 | 12 | — | 0190-sliders.js |
| closedCurve | 13042 | 6 | — | 0190-sliders.js |
| selfCrossings | 13054 | 35 | — | 0190-sliders.js |
| crossesItself | 13089 | 38 | — | 0190-sliders.js |
| overlapShare | 13130 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13166 | 1 | — | 0190-sliders.js |
| curveValue | 13167 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13181 | 23 | — | 0190-sliders.js |
| computeCurves | 13204 | 9 | — | 0190-sliders.js |
| curvesBox | 13214 | 8 | — | 0190-sliders.js |
| drawCurves | 13222 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13242 | 10 | — | 0190-sliders.js |
| openPlot | 13252 | 197 | — | 0190-sliders.js |
| openPlotWith | 13457 | 30 | — | 0190-sliders.js |
| askEngine | 13493 | 4 | — | 0190-sliders.js |
| numValue | 13501 | 4 | — | 0190-sliders.js |
| exactText | 13506 | 4 | — | 0190-sliders.js |
| applyPending | 13511 | 45 | — | 0190-sliders.js |
| compute | 13556 | 92 | — | 0190-sliders.js |
| autoView | 13648 | 50 | — | 0190-sliders.js |
| ctlRoom | 13699 | 4 | — | 0190-sliders.js |
| withoutRoom | 13704 | 5 | — | 0190-sliders.js |
| gifRoom | 13710 | 5 | — | 0190-sliders.js |
| niceStep | 13715 | 6 | — | 0190-sliders.js |
| engineNum | 13722 | 3 | — | 0190-sliders.js |
| fmt | 13726 | 7 | — | 0190-sliders.js |
| gridValues | 13735 | 8 | — | 0190-sliders.js |
| viewOk | 13744 | 4 | — | 0190-sliders.js |
| draw | 13748 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13859 | 27 | — | 0190-sliders.js |
| shortValue | 13888 | 10 | — | 0190-sliders.js |
| zoom | 13898 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13929 | 134 | — | 0190-sliders.js |
| showPoint | 14063 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14089 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14138 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14139 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14144 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14160 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14164 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14165 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14180 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14207 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14217 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14238 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14290 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14294 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14295 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14297 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14306 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14317 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14328 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14339 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14363 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14376 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14397 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14404 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14411 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14430 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14448 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14450 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14463 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14490 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14492 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14497 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14510 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14518 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14520 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14539 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14562 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14568 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14576 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14595 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14626 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14638 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14651 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14653 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14658 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14664 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14665 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14667 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14668 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14675 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14693 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14720 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14788 | 56 | — | 0230-area.js |
| syncAreaBox | 14845 | 8 | — | 0230-area.js |
| setAreaOpen | 14855 | 11 | — | 0230-area.js |
| revToggled | 14868 | 11 | — | 0230-area.js |
| revFailed | 14887 | 6 | — | 0230-area.js |
| revLit | 14893 | 1 | — | 0230-area.js |
| revTo3d | 14894 | 25 | — | 0230-area.js |
| revHint | 14921 | 13 | — | 0230-area.js |
| revReady | 14936 | 7 | — | 0230-area.js |
| buildShapes | 14947 | 27 | — | 0230-area.js |
| buildShapes2d | 14974 | 1 | — | 0230-area.js |
| drawShape2d | 14977 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14988 | 19 | — | 0230-area.js |
| areaG | 15007 | 1 | — | 0230-area.js |
| areaTyped | 15011 | 1 | — | 0230-area.js |
| areaPairChanged | 15012 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15079 | 16 | — | 0230-area.js |
| findCrossings | 15099 | 34 | — | 0230-area.js |
| crossingsOver | 15136 | 12 | — | 0230-area.js |
| niceNumber | 15150 | 14 | — | 0230-area.js |
| short | 15164 | 1 | — | 0230-area.js |
| numberPart | 15166 | 4 | — | 0230-area.js |
| splitRoots | 15171 | 8 | — | 0230-area.js |
| computeArea | 15182 | 10 | — | 0230-area.js |
| areaKey | 15193 | 4 | — | 0230-area.js |
| showAreaMode | 15197 | 7 | — | 0230-area.js |
| setAreaMode | 15204 | 11 | — | 0230-area.js |
| revealArea | 15216 | 9 | — | 0230-area.js |
| computeAreaOnly | 15226 | 75 | — | 0230-area.js |
| seriesY | 15303 | 11 | — | 0230-area.js |
| drawArea | 15314 | 88 | — | 0230-area.js |
| fmtK | 15403 | 5 | — | 0230-area.js |
| revState | 15409 | 4 | — | 0230-area.js |
| revUndoable | 15413 | 12 | — | 0230-area.js |
| revRestore | 15425 | 7 | — | 0230-area.js |
| revOpen | 15433 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15452 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15453 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15455 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15460 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15472 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15475 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15489 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15523 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15530 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15538 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15558 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15568 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15572 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15627 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15629 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15767 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15794 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15874 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16018 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16050 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16063 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16079 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16080 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16082 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16094 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16107 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16114 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16118 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16129 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16335 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16352 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16518 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16536 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16539 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16563 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16583 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16590 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16615 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16628 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16694 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16808 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16843 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16856 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16886 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16908 | 1 | — | 0260-volume.js |
| shapeTo3d | 16910 | 7 | — | 0260-volume.js |
| buildVolume3d | 16917 | 143 | — | 0260-volume.js |
| volumeAuto | 17062 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17074 | 6 | — | 0260-volume.js |
| drawSphere | 17082 | 25 | — | 0260-volume.js |
| clearVolume | 17108 | 8 | — | 0260-volume.js |
| setVolumeShade | 17118 | 15 | — | 0260-volume.js |
| solidNow | 17141 | 7 | — | 0260-volume.js |
| showSolidValues | 17148 | 17 | — | 0260-volume.js |
| solidRefresh | 17166 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17171 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17178 | 30 | — | 0260-volume.js |
| volumeSetup | 17209 | 10 | — | 0260-volume.js |
| realRegion | 17229 | 10 | — | 0260-volume.js |
| findRealRegion | 17239 | 58 | — | 0260-volume.js |
| signChanges | 17298 | 9 | — | 0260-volume.js |
| polar | 17307 | 1 | — | 0260-volume.js |
| regionExpr | 17310 | 6 | — | 0260-volume.js |
| regionNumeric | 17318 | 10 | — | 0260-volume.js |
| regionDigits | 17329 | 1 | — | 0260-volume.js |
| regionExact | 17335 | 1 | — | 0260-volume.js |
| regionIntegral | 17338 | 9 | — | 0260-volume.js |
| aboutValue | 17348 | 1 | — | 0260-volume.js |
| computeVolume | 17351 | 32 | — | 0260-volume.js |
| encOffer | 17386 | 9 | — | 0260-volume.js |
| computeSurface | 17397 | 64 | — | 0260-volume.js |
| encD | 17484 | 1 | — | 0260-volume.js |
| encGrid | 17486 | 5 | — | 0260-volume.js |
| encParts | 17492 | 22 | — | 0260-volume.js |
| encEdge | 17516 | 14 | — | 0260-volume.js |
| nearSimples | 17531 | 12 | — | 0260-volume.js |
| nearSimple | 17543 | 1 | — | 0260-volume.js |
| shiftSq | 17545 | 1 | — | 0260-volume.js |
| encValues | 17547 | 1 | — | 0260-volume.js |
| encRound | 17549 | 39 | — | 0260-volume.js |
| encRect | 17590 | 33 | — | 0260-volume.js |
| encSum | 17625 | 28 | — | 0260-volume.js |
| encNumeric | 17655 | 6 | — | 0260-volume.js |
| encText | 17662 | 12 | — | 0260-volume.js |
| encExpr | 17676 | 13 | — | 0260-volume.js |
| encIntegral | 17691 | 20 | — | 0260-volume.js |
| encRegion | 17714 | 34 | — | 0260-volume.js |
| computeEnclosed | 17749 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17839 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17840 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17854 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17871 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17873 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17972 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18044 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18061 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18061 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18063 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18070 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18085 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18093 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18099 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18133 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18143 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18155 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18239 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18245 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18263 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18336 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18338 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18347 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18372 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18403 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18469 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18489 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18502 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18513 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18514 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18520 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18570 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18571 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18577 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18601 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18610 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18641 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18648 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18651 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18658 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18676 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18680 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18703 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18710 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18715 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18716 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18899 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18912 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18962 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18970 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18986 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19020 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19038 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19039 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19046 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19052 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19064 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19069 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19084 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19103 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19124 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19174 | 10 | — | 0290-3d-plot-1.js |
| labText | 19185 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19188 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19189 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19200 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19215 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19220 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19239 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19254 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19283 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19285 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19287 | 1 | — | 0290-3d-plot-1.js |
| digits | 19289 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19299 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19303 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19310 | 29 | — | 0290-3d-plot-1.js |
| digText | 19340 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19349 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19351 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19353 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19357 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19369 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19449 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19458 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19474 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19481 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19650 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19677 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19706 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19727 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19739 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19752 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19765 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19825 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19828 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19857 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19935 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19966 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20008 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20054 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20061 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20067 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20076 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20081 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20087 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20088 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20089 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20093 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20094 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20095 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20103 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20155 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20179 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20236 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20266 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20297 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20321 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20328 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20383 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20390 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20601 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20620 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20663 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20666 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20667 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20669 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20673 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20679 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20794 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20842 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20862 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20997 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21010 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21067 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21188 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21353 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21396 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21596 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21617 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21619 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21630 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21649 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21680 | 1 | — | 0310-3d-plot-3.js |
| pp | 21682 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21685 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21692 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21702 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21709 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21747 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21787 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21795 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21802 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21832 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21834 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21841 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21858 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21872 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21947 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22062 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22132 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22161 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22214 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22239 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22298 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22310 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22562 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22566 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23349 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23362 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23383 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23414 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23634 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23635 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23637 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23646 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23647 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23649 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23652 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23653 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23659 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23670 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23671 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23684 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23717 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23731 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23751 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23774 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23798 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23819 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23834 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23854 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23879 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23889 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23912 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 23925 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23951 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24480 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24486 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24488 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24507 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24565 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24569 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24575 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24583 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24595 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24797 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24800 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24803 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24804 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24805 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24831 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24838 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24850 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24859 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24879 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24902 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24908 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24912 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24931 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24969 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25013 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25047 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25049 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25050 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25056 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25058 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25070 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25083 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25095 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25106 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25125 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25138 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25160 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25167 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25179 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25184 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25229 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25257 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25272 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25309 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25377 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25588 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25613 | 14 | — | 0380-user-definitions.js |
| noteNames | 25628 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25644 | 26 | — | 0380-user-definitions.js |
| renameDef | 25674 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25683 | 1 | — | 0380-user-definitions.js |
| openDefs | 25684 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25831 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25839 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25858 | 9 | — | 0390-exchange-rates.js |
| openRates | 25867 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25901 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25911 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25912 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25921 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25932 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25942 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25986 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26007 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26019 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26032 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26045 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26046 | 28 | — | 0400-history-search-selection.js |
| selKey | 26079 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26080 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26104 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26129 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26137 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26165 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26173 | 12 | — | 0400-history-search-selection.js |
| selMore | 26185 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26258 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26263 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26275 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26276 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26292 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26301 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26326 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26351 | 12 | — | 0410-memory-keys.js |
| showMemory | 26363 | 6 | — | 0410-memory-keys.js |
| memOp | 26375 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26392 | 3 | — | 0410-memory-keys.js |
| memAdd | 26395 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26445 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26462 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26472 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26478 | 5 | — | 0420-what-is-new.js |
| closeNews | 26485 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26486 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26531 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26554 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26555 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26558 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26569 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26571 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26600 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26610 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26615 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26624 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26674 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26676 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26692 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26701 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26710 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26728 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26750 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26768 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26777 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26794 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26797 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26803 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26812 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26822 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26833 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26856 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26877 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26878 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26892 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26898 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26904 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26919 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27023 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27030 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27058 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27064 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27073 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27080 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27089 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27094 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27099 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27100 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27101 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27110 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27115 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27126 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27133 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27157 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27160 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27177 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27208 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27215 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27218 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27221 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27225 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27236 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27255 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27473 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27491 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27493 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27501 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27504 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27513 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27520 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27527 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27555 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27556 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27560 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27572 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27586 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27648 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27681 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27770 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27783 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27816 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27879 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27881 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27917 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27924 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27926 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27927 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27929 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27929 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27930 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27932 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27934 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27935 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27938 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27942 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27942 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27944 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27945 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27946 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27948 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27950 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27963 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27969 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27972 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27973 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27977 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28038 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28048 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28058 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28161 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28236 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28286 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28359 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28399 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28404 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28410 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28468 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28475 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28477 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28497 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28498 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28499 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28501 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28504 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28505 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28551 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28566 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28570 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28576 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28582 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28628 | 1 | — | 0450-conversion.js |
| fuelFrom | 28629 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28632 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28651 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28653 | 5 | — | 0460-statistics-1.js |
| statNum | 28659 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28674 | 5 | — | 0460-statistics-1.js |
| statVal | 28683 | 4 | — | 0460-statistics-1.js |
| statPlain | 28695 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28706 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28718 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28730 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28743 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28750 | 4 | — | 0460-statistics-1.js |
| statMedian | 28760 | 1 | — | 0460-statistics-1.js |
| statSum | 28764 | 5 | — | 0460-statistics-1.js |
| statOne | 28770 | 17 | — | 0460-statistics-1.js |
| allSame | 28790 | 1 | — | 0460-statistics-1.js |
| statLine | 28793 | 17 | — | 0460-statistics-1.js |
| statR2 | 28812 | 10 | — | 0460-statistics-1.js |
| statModels | 28823 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28942 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28952 | 14 | — | 0460-statistics-1.js |
| slipKey | 28994 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28996 | 155 | — | 0460-statistics-1.js |
| importDecode | 29166 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29183 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29204 | 7 | — | 0460-statistics-1.js |
| importParse | 29212 | 33 | — | 0460-statistics-1.js |
| importFailText | 29245 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29256 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29271 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29346 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29370 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29376 | 2 | — | 0460-statistics-1.js |
| noteWord | 29380 | 1 | — | 0460-statistics-1.js |
| noteUses | 29382 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29396 | 665 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30066 | 9 | — | 0460-statistics-1.js |
| DISTS | 30076 | 7 | — | 0460-statistics-1.js |
| distCheck | 30085 | 7 | — | 0460-statistics-1.js |
| distPdf | 30093 | 14 | — | 0460-statistics-1.js |
| distMoments | 30128 | 7 | — | 0470-statistics-2.js |
| distRange | 30135 | 8 | — | 0470-statistics-2.js |
| distExpr | 30149 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30166 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30209 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30237 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30253 | 8 | — | 0470-statistics-2.js |
| tickNum | 30261 | 1 | — | 0470-statistics-2.js |
| binStep | 30265 | 10 | — | 0470-statistics-2.js |
| statPoly | 30276 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30297 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30299 | 1 | — | 0470-statistics-2.js |
| statsNow | 30305 | 1 | — | 0470-statistics-2.js |
| statsWith | 30312 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30324 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30347 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30361 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31098 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31463 | 1 | — | 0480-tools-1.js |
| toolMatches | 31464 | 6 | — | 0480-tools-1.js |
| toolTexts | 31475 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31488 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31497 | 4 | — | 0480-tools-1.js |
| toolMoment | 31506 | 1 | — | 0480-tools-1.js |
| toolCopy | 31507 | 1 | — | 0480-tools-1.js |
| toolKeep | 31508 | 1 | — | 0480-tools-1.js |
| toolMemo | 31510 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31511 | 1 | — | 0480-tools-1.js |
| itApi | 31512 | 8 | — | 0480-tools-1.js |
| loadCAD | 31521 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31527 | 4 | — | 0480-tools-1.js |
| cadApi | 31531 | 12 | — | 0480-tools-1.js |
| openCAD | 31543 | 4 | — | 0480-tools-1.js |
| pickCad | 31549 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31574 | 8 | — | 0480-tools-1.js |
| cadArrived | 31582 | 26 | — | 0480-tools-1.js |
| loadAR | 31609 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31612 | 4 | — | 0480-tools-1.js |
| arApi | 31618 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31625 | 3 | — | 0480-tools-1.js |
| loadTech | 31631 | 4 | — | 0480-tools-1.js |
| jsonOf | 31635 | 1 | — | 0480-tools-1.js |
| techApi | 31636 | 23 | — | 0480-tools-1.js |
| openTech | 31659 | 3 | — | 0480-tools-1.js |
| addToolLine | 31664 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31678 | 1 | — | 0480-tools-1.js |
| itKindOf | 31683 | 15 | — | 0480-tools-1.js |
| itWork | 31698 | 4 | — | 0480-tools-1.js |
| itPreview | 31703 | 8 | — | 0480-tools-1.js |
| itCommit | 31712 | 8 | — | 0480-tools-1.js |
| updateItBand | 31723 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31739 | 3 | — | 0480-tools-1.js |
| useTool | 31742 | 11 | — | 0480-tools-1.js |
| toolRow | 31753 | 5 | — | 0480-tools-1.js |
| openTools | 31758 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31824 | 2 | — | 0480-tools-1.js |
| PV | 31827 | 23 | — | 0480-tools-1.js |
| PHYS | 31852 | 144 | — | 0480-tools-1.js |
| sigDigits | 31997 | 8 | — | 0480-tools-1.js |
| sigRound | 32007 | 13 | — | 0480-tools-1.js |
| unitShow | 32021 | 1 | — | 0480-tools-1.js |
| supNum | 32022 | 1 | — | 0480-tools-1.js |
| unitDim | 32025 | 8 | — | 0480-tools-1.js |
| physValue | 32035 | 11 | — | 0480-tools-1.js |
| physParse | 32047 | 6 | — | 0480-tools-1.js |
| physSolve | 32054 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32094 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32295 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32296 | 1 | — | 0480-tools-1.js |
| prRng | 32299 | 5 | — | 0480-tools-1.js |
| prGcd | 32304 | 1 | — | 0480-tools-1.js |
| prQ | 32305 | 1 | — | 0480-tools-1.js |
| prQtext | 32306 | 1 | — | 0480-tools-1.js |
| prPoly | 32309 | 9 | — | 0480-tools-1.js |
| prMake | 32319 | 75 | — | 0480-tools-1.js |
| prSteps | 32395 | 1 | — | 0480-tools-1.js |
| prAsk | 32396 | 6 | — | 0480-tools-1.js |
| prAnswer | 32403 | 8 | — | 0480-tools-1.js |
| prParts | 32412 | 7 | — | 0480-tools-1.js |
| prJudge | 32420 | 23 | — | 0480-tools-1.js |
| prHint | 32444 | 11 | — | 0480-tools-1.js |
| prRedo | 32455 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32456 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32457 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32461 | 2 | — | 0480-tools-1.js |
| prIsIT | 32463 | 1 | — | 0480-tools-1.js |
| prSub | 32464 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32465 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32466 | 76 | — | 0480-tools-1.js |
| prAskIT | 32542 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32568 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32580 | 18 | — | 0480-tools-1.js |
| prHintIT | 32599 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32627 | 32 | — | 0480-tools-1.js |
| itGoName | 32775 | 6 | — | 0490-tools-2.js |
| itGo | 32781 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32786 | 23 | — | 0490-tools-2.js |
| openITIndex | 32809 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32823 | 13 | — | 0490-tools-2.js |
| prPrint | 32836 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32846 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32956 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33040 | 1 | — | 0490-tools-2.js |
| cardOf | 33049 | 1 | — | 0490-tools-2.js |
| levelName | 33050 | 1 | — | 0490-tools-2.js |
| openLearn | 33051 | 30 | — | 0490-tools-2.js |
| cardGraph | 33082 | 34 | — | 0490-tools-2.js |
| cardExample | 33119 | 18 | — | 0490-tools-2.js |
| cardSection | 33137 | 1 | — | 0490-tools-2.js |
| symLearned | 33154 | 1 | — | 0490-tools-2.js |
| symDictInto | 33155 | 26 | — | 0490-tools-2.js |
| symExample | 33183 | 5 | — | 0490-tools-2.js |
| symSlider | 33189 | 25 | — | 0490-tools-2.js |
| openSymCard | 33215 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33242 | 33 | — | 0490-tools-2.js |
| openCard | 33276 | 34 | — | 0490-tools-2.js |
| autoArgs | 33311 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33321 | 27 | — | 0490-tools-2.js |
| keyWhere | 33352 | 8 | — | 0490-tools-2.js |
| howShown | 33360 | 1 | — | 0490-tools-2.js |
| howGo | 33361 | 1 | — | 0490-tools-2.js |
| howRow | 33362 | 9 | — | 0490-tools-2.js |
| cardForLine | 33372 | 24 | — | 0490-tools-2.js |
| cardKeys | 33397 | 1 | — | 0490-tools-2.js |
| cardHow | 33402 | 7 | — | 0490-tools-2.js |
| lsE | 33410 | 1 | — | 0490-tools-2.js |
| lsS | 33411 | 1 | — | 0490-tools-2.js |
| lessonFill | 33422 | 10 | — | 0490-tools-2.js |
| prHow | 33433 | 1 | — | 0490-tools-2.js |
| unitSheet | 33436 | 10 | — | 0490-tools-2.js |
| newestLine | 33449 | 1 | — | 0490-tools-2.js |
| openToolId | 33450 | 1 | — | 0490-tools-2.js |
| open3dTry | 33451 | 7 | — | 0490-tools-2.js |
| needLine | 33458 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33459 | 36 | — | 0490-tools-2.js |
| openAppCard | 33495 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33514 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33519 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33527 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33539 | 8 | — | 0500-lists.js |
| openLists | 33547 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33557 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33616 | 2 | — | 0510-result-actions.js |
| copyActs | 33618 | 1 | — | 0510-result-actions.js |
| valueSheet | 33619 | 6 | — | 0510-result-actions.js |
| resultSheet | 33627 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33641 | 7 | — | 0510-result-actions.js |
| keepResult | 33653 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33820 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34022 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34059 | 10 | — | 0520-settings.js |
| fitBar | 34075 | 8 | — | 0520-settings.js |
| fitEntry | 34093 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34109 | 10 | — | 0520-settings.js |
| precisionSheet | 34120 | 14 | — | 0520-settings.js |
| cycle | 34134 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34160 | 5 | — | 0530-about.js |
| shareApp | 34166 | 6 | — | 0530-about.js |
| sendFeedback | 34174 | 9 | — | 0530-about.js |
| openAbout | 34183 | 51 | — | 0530-about.js |
| loadLicenses | 34235 | 10 | — | 0530-about.js |
| openLicenses | 34245 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34275 | 1 | — | 0540-pro.js |
| proPrompt | 34281 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34318 | 5 | — | 0540-pro.js |
| openTerms | 34326 | 1 | — | 0540-pro.js |
| cautionLine | 34332 | 4 | — | 0540-pro.js |
| joinSentences | 34337 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34342 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34354 | 1 | — | 0540-pro.js |
| PRO_LINE | 34356 | 24 | — | 0540-pro.js |
| PRO_INFO | 34381 | 32 | — | 0540-pro.js |
| proFeatures | 34417 | 7 | — | 0540-pro.js |
| proIco | 34447 | 6 | — | 0540-pro.js |
| freeFeatures | 34454 | 6 | — | 0540-pro.js |
| openPro | 34460 | 7 | — | 0540-pro.js |
| proStrip | 34471 | 18 | — | 0540-pro.js |
| fillPro | 34489 | 78 | — | 0540-pro.js |
| buyPro | 34567 | 4 | — | 0540-pro.js |
| restorePro | 34571 | 5 | — | 0540-pro.js |
| proChanged | 34577 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34593 | 30 | — | 0550-export.js |
| plainNumber | 34628 | 4 | — | 0550-export.js |
| clearHistImport | 34640 | 4 | histImport | 0550-export.js |
| importHistory | 34644 | 6 | histImport | 0550-export.js |
| csvContext | 34665 | 6 | — | 0550-export.js |
| readContext | 34671 | 13 | — | 0550-export.js |
| mapSnapshot | 34684 | 1 | — | 0550-export.js |
| fitFormOk | 34689 | 1 | — | 0550-export.js |
| histArith | 34695 | 28 | — | 0550-export.js |
| histValueOk | 34723 | 1 | — | 0550-export.js |
| histDec | 34731 | 1 | — | 0550-export.js |
| histKindCell | 34739 | 1 | — | 0550-export.js |
| histValueCell | 34746 | 1 | — | 0550-export.js |
| histSolFits | 34749 | 9 | — | 0550-export.js |
| histValueFits | 34761 | 21 | — | 0550-export.js |
| histToolFromFile | 34786 | 15 | — | 0550-export.js |
| histKeyExpr | 34802 | 1 | — | 0550-export.js |
| histFromComma | 34804 | 7 | — | 0550-export.js |
| histFromFile | 34815 | 6 | — | 0550-export.js |
| histExprFromFile | 34824 | 4 | — | 0550-export.js |
| histMinute | 34830 | 1 | — | 0550-export.js |
| histFileSame | 34843 | 23 | — | 0550-export.js |
| histAnswerKey | 34869 | 6 | — | 0550-export.js |
| histSameLine | 34878 | 2 | — | 0550-export.js |
| renumberRead | 34884 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34899 | 6 | — | 0550-export.js |
| parseHistoryFile | 34906 | 91 | — | 0550-export.js |
| histCsvKey | 35022 | 1 | — | 0550-export.js |
| readHistoryFile | 35031 | 85 | histPinned | 0550-export.js |
| historyFileText | 35120 | 1 | — | 0550-export.js |
| exportHistory | 35123 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35154 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35159 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35167 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35177 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35183 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35192 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35210 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35240 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35263 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35270 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35305 | 7 | — | 0570-back-pause.js |
| resetKeys | 35316 | 5 | — | 0570-back-pause.js |
| resetSheet | 35321 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35346 | 12 | — | 0570-back-pause.js |
| undoReady | 35360 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35364 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35366 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35369 | 6 | — | 0570-back-pause.js |
| resetAll | 35375 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35405 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35414 | 23 | — | 0570-back-pause.js |
| defsOf | 35437 | 1 | — | 0570-back-pause.js |
| namesGone | 35439 | 10 | — | 0570-back-pause.js |
| putBackLater | 35451 | 7 | — | 0570-back-pause.js |
| resetUndo | 35458 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35519 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35528 | 4 | — | 0570-back-pause.js |
| plainObj | 35532 | 1 | — | 0570-back-pause.js |
| keptInner | 35534 | 1 | — | 0570-back-pause.js |
| nameOk | 35536 | 1 | — | 0570-back-pause.js |
| textOk | 35537 | 1 | — | 0570-back-pause.js |
| defVarOk | 35538 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35539 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35542 | 2 | — | 0570-back-pause.js |
| backupValue | 35545 | 56 | — | 0570-back-pause.js |
| backupCheck | 35604 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35653 | 4 | — | 0570-back-pause.js |
| utf8Size | 35678 | 10 | — | 0570-back-pause.js |
| megabytes | 35688 | 1 | — | 0570-back-pause.js |
| groupedInt | 35689 | 1 | — | 0570-back-pause.js |
| backupOver | 35691 | 35 | — | 0570-back-pause.js |
| backupData | 35727 | 24 | — | 0570-back-pause.js |
| backupExport | 35751 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35788 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35802 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35820 | 13 | — | 0570-back-pause.js |
| backupArrived | 35834 | 7 | — | 0570-back-pause.js |
| backupSheet | 35842 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35872 | 1 | — | 0570-back-pause.js |
| defineEach | 35874 | 12 | — | 0570-back-pause.js |
| backupApply | 35886 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 35935 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35936 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35969 | 3 | — | 0580-boot.js |
| activeSkin | 35972 | 1 | — | 0580-boot.js |
| skinFace | 35974 | 6 | — | 0580-boot.js |
| openSettingAt | 35981 | 8 | — | 0580-boot.js |
| openThemes | 35990 | 5 | — | 0580-boot.js |
| closeSkinTip | 36000 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36001 | 21 | skinTip | 0580-boot.js |
| tellBars | 36025 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36035 | 7 | — | 0580-boot.js |
| addKeyHint | 36043 | 4 | — | 0580-boot.js |
| syncKeyHints | 36047 | 6 | — | 0580-boot.js |
| fitKeyHints | 36055 | 13 | — | 0580-boot.js |
| applyTheme | 36069 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36100 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36124 | 20 | — | 0580-boot.js |
| chooseLanguage | 36147 | 5 | — | 0580-boot.js |
| langAutoLabel | 36153 | 5 | — | 0580-boot.js |
| langAutoNote | 36158 | 1 | — | 0580-boot.js |
| setLanguage | 36159 | 25 | — | 0580-boot.js |
| boot | 36208 | 28 | — | 0580-boot.js |
| startupMark | 36241 | 8 | — | 0580-boot.js |
| startEngine | 36249 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
