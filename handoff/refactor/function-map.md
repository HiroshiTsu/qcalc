# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,294、ページの関数の一番上の関数 1,588、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22569 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30349 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29384 | 665 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23944 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22313 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5113 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27243 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25365 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16132 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33808 | 202 | settings | 0520-settings.js |
| openPlot | 13252 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21399 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24583 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32082 | 193 | tools | 0480-tools-1.js |
| openWhole | 8746 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18719 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20393 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19484 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16355 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21191 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31086 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28984 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11036 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25672 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31840 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16920 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15877 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15632 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13929 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20865 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11198 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1545 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2536 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27476 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1417 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10486 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1552 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2042 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2277 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25845 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7886 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2501 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25973 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29257 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1549 | 46 | 2 | keepLine, releaseKept |
| histSel | 1525 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1554 | 7 | 2 | liveCell, liveCellOff |
| page | 1836 | 7 | 2 | setPage, settingsChanged |
| sugData | 12109 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35922 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1525 | 4 | 2 | closeNews, showNews |
| memory | 1527 | 4 | 2 | memAdd, memOp |
| fromBand | 1555 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 494 | 3 | 2 | ansAgain, ansBack |
| committing | 5090 | 3 | 2 | commit, commitWork |
| stopping | 5090 | 3 | 2 | commit, commitWork |
| skinTip | 35987 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1525 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1554 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1625 | 2 | 2 | autoFold, foldKeys |
| refitT | 650 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 731 | 1 | 2 | openSettings, saveSettings |
| livePending | 1553 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5090 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11569 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12109 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34625 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26688 | 4 | 1 | digitsMark |
| histReveal | 1558 | 3 | 1 | revealHistLine |
| pinch | 1685 | 3 | 1 | bindPinch |
| engineName | 34138 | 3 | 1 | startEngine |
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
| exactIntegral | 14339 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14364 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14379 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14400 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14407 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14414 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14433 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14451 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14453 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14466 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14493 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14495 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14500 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14513 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14521 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14523 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14542 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14565 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14571 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14579 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14598 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14629 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14641 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14654 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14656 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14661 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14667 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14668 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14670 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14671 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14678 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14696 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14723 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14791 | 56 | — | 0230-area.js |
| syncAreaBox | 14848 | 8 | — | 0230-area.js |
| setAreaOpen | 14858 | 11 | — | 0230-area.js |
| revToggled | 14871 | 11 | — | 0230-area.js |
| revFailed | 14890 | 6 | — | 0230-area.js |
| revLit | 14896 | 1 | — | 0230-area.js |
| revTo3d | 14897 | 25 | — | 0230-area.js |
| revHint | 14924 | 13 | — | 0230-area.js |
| revReady | 14939 | 7 | — | 0230-area.js |
| buildShapes | 14950 | 27 | — | 0230-area.js |
| buildShapes2d | 14977 | 1 | — | 0230-area.js |
| drawShape2d | 14980 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14991 | 19 | — | 0230-area.js |
| areaG | 15010 | 1 | — | 0230-area.js |
| areaTyped | 15014 | 1 | — | 0230-area.js |
| areaPairChanged | 15015 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15082 | 16 | — | 0230-area.js |
| findCrossings | 15102 | 34 | — | 0230-area.js |
| crossingsOver | 15139 | 12 | — | 0230-area.js |
| niceNumber | 15153 | 14 | — | 0230-area.js |
| short | 15167 | 1 | — | 0230-area.js |
| numberPart | 15169 | 4 | — | 0230-area.js |
| splitRoots | 15174 | 8 | — | 0230-area.js |
| computeArea | 15185 | 10 | — | 0230-area.js |
| areaKey | 15196 | 4 | — | 0230-area.js |
| showAreaMode | 15200 | 7 | — | 0230-area.js |
| setAreaMode | 15207 | 11 | — | 0230-area.js |
| revealArea | 15219 | 9 | — | 0230-area.js |
| computeAreaOnly | 15229 | 75 | — | 0230-area.js |
| seriesY | 15306 | 11 | — | 0230-area.js |
| drawArea | 15317 | 88 | — | 0230-area.js |
| fmtK | 15406 | 5 | — | 0230-area.js |
| revState | 15412 | 4 | — | 0230-area.js |
| revUndoable | 15416 | 12 | — | 0230-area.js |
| revRestore | 15428 | 7 | — | 0230-area.js |
| revOpen | 15436 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15455 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15456 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15458 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15463 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15475 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15478 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15492 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15526 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15533 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15541 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15561 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15571 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15575 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15630 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15632 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15770 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15797 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15877 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16021 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16053 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16066 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16082 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16083 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16085 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16097 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16110 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16117 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16121 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16132 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16338 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16355 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16521 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16539 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16542 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16566 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16586 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16593 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16618 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16631 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16697 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16811 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16846 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16859 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16889 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16911 | 1 | — | 0260-volume.js |
| shapeTo3d | 16913 | 7 | — | 0260-volume.js |
| buildVolume3d | 16920 | 143 | — | 0260-volume.js |
| volumeAuto | 17065 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17077 | 6 | — | 0260-volume.js |
| drawSphere | 17085 | 25 | — | 0260-volume.js |
| clearVolume | 17111 | 8 | — | 0260-volume.js |
| setVolumeShade | 17121 | 15 | — | 0260-volume.js |
| solidNow | 17144 | 7 | — | 0260-volume.js |
| showSolidValues | 17151 | 17 | — | 0260-volume.js |
| solidRefresh | 17169 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17174 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17181 | 30 | — | 0260-volume.js |
| volumeSetup | 17212 | 10 | — | 0260-volume.js |
| realRegion | 17232 | 10 | — | 0260-volume.js |
| findRealRegion | 17242 | 58 | — | 0260-volume.js |
| signChanges | 17301 | 9 | — | 0260-volume.js |
| polar | 17310 | 1 | — | 0260-volume.js |
| regionExpr | 17313 | 6 | — | 0260-volume.js |
| regionNumeric | 17321 | 10 | — | 0260-volume.js |
| regionDigits | 17332 | 1 | — | 0260-volume.js |
| regionExact | 17338 | 1 | — | 0260-volume.js |
| regionIntegral | 17341 | 9 | — | 0260-volume.js |
| aboutValue | 17351 | 1 | — | 0260-volume.js |
| computeVolume | 17354 | 32 | — | 0260-volume.js |
| encOffer | 17389 | 9 | — | 0260-volume.js |
| computeSurface | 17400 | 64 | — | 0260-volume.js |
| encD | 17487 | 1 | — | 0260-volume.js |
| encGrid | 17489 | 5 | — | 0260-volume.js |
| encParts | 17495 | 22 | — | 0260-volume.js |
| encEdge | 17519 | 14 | — | 0260-volume.js |
| nearSimples | 17534 | 12 | — | 0260-volume.js |
| nearSimple | 17546 | 1 | — | 0260-volume.js |
| shiftSq | 17548 | 1 | — | 0260-volume.js |
| encValues | 17550 | 1 | — | 0260-volume.js |
| encRound | 17552 | 39 | — | 0260-volume.js |
| encRect | 17593 | 33 | — | 0260-volume.js |
| encSum | 17628 | 28 | — | 0260-volume.js |
| encNumeric | 17658 | 6 | — | 0260-volume.js |
| encText | 17665 | 12 | — | 0260-volume.js |
| encExpr | 17679 | 13 | — | 0260-volume.js |
| encIntegral | 17694 | 20 | — | 0260-volume.js |
| encRegion | 17717 | 34 | — | 0260-volume.js |
| computeEnclosed | 17752 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17842 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17843 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17857 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17874 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17876 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17975 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18047 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18064 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18064 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18066 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18073 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18088 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18096 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18102 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18136 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18146 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18158 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18242 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18248 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18266 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18339 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18341 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18350 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18375 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18406 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18472 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18492 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18505 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18516 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18517 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18523 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18573 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18574 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18580 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18604 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18613 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18644 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18651 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18654 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18661 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18679 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18683 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18706 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18713 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18718 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18719 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18902 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18915 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18965 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18973 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18989 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19023 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19041 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19042 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19049 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19055 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19067 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19072 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19087 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19106 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19127 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19177 | 10 | — | 0290-3d-plot-1.js |
| labText | 19188 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19191 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19192 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19203 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19218 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19223 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19242 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19257 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19286 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19288 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19290 | 1 | — | 0290-3d-plot-1.js |
| digits | 19292 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19302 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19306 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19313 | 29 | — | 0290-3d-plot-1.js |
| digText | 19343 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19352 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19354 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19356 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19360 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19372 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19452 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19461 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19477 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19484 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19653 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19680 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19709 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19730 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19742 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19755 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19768 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19828 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19831 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19860 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19938 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19969 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20011 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20057 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20064 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20070 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20079 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20084 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20090 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20091 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20092 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20096 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20097 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20098 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20106 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20158 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20182 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20239 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20269 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20300 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20324 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20331 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20386 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20393 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20604 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20623 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20666 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20669 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20670 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20672 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20676 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20682 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20797 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20845 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20865 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21000 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21013 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21070 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21191 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21356 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21399 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21599 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21620 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21622 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21633 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21652 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21683 | 1 | — | 0310-3d-plot-3.js |
| pp | 21685 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21688 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21695 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21705 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21712 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21750 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21790 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21798 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21805 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21835 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21837 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21844 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21861 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21875 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21950 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22065 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22135 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22164 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22217 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22242 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22301 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22313 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22565 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22569 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23352 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23365 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23386 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23417 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23637 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23638 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23640 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23649 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23650 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23652 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23655 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23656 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23662 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23673 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23674 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23687 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23720 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23734 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23754 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23777 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23801 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23822 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23837 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23857 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23882 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23892 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23915 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23944 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24468 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24474 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24476 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24495 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24553 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24557 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24563 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24571 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24583 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24785 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24788 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24791 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24792 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24793 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24819 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24826 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24838 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24847 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24867 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24890 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24896 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24900 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24919 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24957 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25001 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25035 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25037 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25038 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25044 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25046 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25058 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25071 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25083 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25094 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25113 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25126 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25148 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25155 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25167 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25172 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25217 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25245 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25260 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25297 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25365 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25576 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25601 | 14 | — | 0380-user-definitions.js |
| noteNames | 25616 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25632 | 26 | — | 0380-user-definitions.js |
| renameDef | 25662 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25671 | 1 | — | 0380-user-definitions.js |
| openDefs | 25672 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25819 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25827 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25846 | 9 | — | 0390-exchange-rates.js |
| openRates | 25855 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25889 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25899 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25900 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25909 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25920 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25930 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25974 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25995 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26007 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26020 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26033 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26034 | 28 | — | 0400-history-search-selection.js |
| selKey | 26067 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26068 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26092 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26117 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26125 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26153 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26161 | 12 | — | 0400-history-search-selection.js |
| selMore | 26173 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26246 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26251 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26263 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26264 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26280 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26289 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26314 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26339 | 12 | — | 0410-memory-keys.js |
| showMemory | 26351 | 6 | — | 0410-memory-keys.js |
| memOp | 26363 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26380 | 3 | — | 0410-memory-keys.js |
| memAdd | 26383 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26433 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26450 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26460 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26466 | 5 | — | 0420-what-is-new.js |
| closeNews | 26473 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26474 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26519 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26542 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26543 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26546 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26557 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26559 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26588 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26598 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26603 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26612 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26662 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26664 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26680 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26689 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26698 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26716 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26738 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26756 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26765 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26782 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26785 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26791 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26800 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26810 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26821 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26844 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26865 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26866 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26880 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26886 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26892 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26907 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27011 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27018 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27046 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27052 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27061 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27068 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27077 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27082 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27087 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27088 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27089 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27098 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27103 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27114 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27121 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27145 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27148 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27165 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27196 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27203 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27206 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27209 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27213 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27224 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27243 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27461 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27479 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27481 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27489 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27492 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27501 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27508 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27515 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27543 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27544 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27548 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27560 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27574 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27636 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27669 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27758 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27771 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27804 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27867 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27869 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27905 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27912 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27914 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27915 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27917 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27917 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27918 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27920 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27922 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27923 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27926 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27930 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27930 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27932 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27933 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27934 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27936 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27938 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27951 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27957 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27960 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27961 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27965 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28026 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28036 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28046 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28149 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28224 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28274 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28347 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28387 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28392 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28398 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28456 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28463 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28465 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28485 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28486 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28487 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28489 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28492 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28493 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28539 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28554 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28558 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28564 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28570 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28616 | 1 | — | 0450-conversion.js |
| fuelFrom | 28617 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28620 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28639 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28641 | 5 | — | 0460-statistics-1.js |
| statNum | 28647 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28662 | 5 | — | 0460-statistics-1.js |
| statVal | 28671 | 4 | — | 0460-statistics-1.js |
| statPlain | 28683 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28694 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28706 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28718 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28731 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28738 | 4 | — | 0460-statistics-1.js |
| statMedian | 28748 | 1 | — | 0460-statistics-1.js |
| statSum | 28752 | 5 | — | 0460-statistics-1.js |
| statOne | 28758 | 17 | — | 0460-statistics-1.js |
| allSame | 28778 | 1 | — | 0460-statistics-1.js |
| statLine | 28781 | 17 | — | 0460-statistics-1.js |
| statR2 | 28800 | 10 | — | 0460-statistics-1.js |
| statModels | 28811 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28930 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28940 | 14 | — | 0460-statistics-1.js |
| slipKey | 28982 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28984 | 155 | — | 0460-statistics-1.js |
| importDecode | 29154 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29171 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29192 | 7 | — | 0460-statistics-1.js |
| importParse | 29200 | 33 | — | 0460-statistics-1.js |
| importFailText | 29233 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29244 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29259 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29334 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29358 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29364 | 2 | — | 0460-statistics-1.js |
| noteWord | 29368 | 1 | — | 0460-statistics-1.js |
| noteUses | 29370 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29384 | 665 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30054 | 9 | — | 0460-statistics-1.js |
| DISTS | 30064 | 7 | — | 0460-statistics-1.js |
| distCheck | 30073 | 7 | — | 0460-statistics-1.js |
| distPdf | 30081 | 14 | — | 0460-statistics-1.js |
| distMoments | 30116 | 7 | — | 0470-statistics-2.js |
| distRange | 30123 | 8 | — | 0470-statistics-2.js |
| distExpr | 30137 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30154 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30197 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30225 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30241 | 8 | — | 0470-statistics-2.js |
| tickNum | 30249 | 1 | — | 0470-statistics-2.js |
| binStep | 30253 | 10 | — | 0470-statistics-2.js |
| statPoly | 30264 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30285 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30287 | 1 | — | 0470-statistics-2.js |
| statsNow | 30293 | 1 | — | 0470-statistics-2.js |
| statsWith | 30300 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30312 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30335 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30349 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31086 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31451 | 1 | — | 0480-tools-1.js |
| toolMatches | 31452 | 6 | — | 0480-tools-1.js |
| toolTexts | 31463 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31476 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31485 | 4 | — | 0480-tools-1.js |
| toolMoment | 31494 | 1 | — | 0480-tools-1.js |
| toolCopy | 31495 | 1 | — | 0480-tools-1.js |
| toolKeep | 31496 | 1 | — | 0480-tools-1.js |
| toolMemo | 31498 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31499 | 1 | — | 0480-tools-1.js |
| itApi | 31500 | 8 | — | 0480-tools-1.js |
| loadCAD | 31509 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31515 | 4 | — | 0480-tools-1.js |
| cadApi | 31519 | 12 | — | 0480-tools-1.js |
| openCAD | 31531 | 4 | — | 0480-tools-1.js |
| pickCad | 31537 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31562 | 8 | — | 0480-tools-1.js |
| cadArrived | 31570 | 26 | — | 0480-tools-1.js |
| loadAR | 31597 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31600 | 4 | — | 0480-tools-1.js |
| arApi | 31606 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31613 | 3 | — | 0480-tools-1.js |
| loadTech | 31619 | 4 | — | 0480-tools-1.js |
| jsonOf | 31623 | 1 | — | 0480-tools-1.js |
| techApi | 31624 | 23 | — | 0480-tools-1.js |
| openTech | 31647 | 3 | — | 0480-tools-1.js |
| addToolLine | 31652 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31666 | 1 | — | 0480-tools-1.js |
| itKindOf | 31671 | 15 | — | 0480-tools-1.js |
| itWork | 31686 | 4 | — | 0480-tools-1.js |
| itPreview | 31691 | 8 | — | 0480-tools-1.js |
| itCommit | 31700 | 8 | — | 0480-tools-1.js |
| updateItBand | 31711 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31727 | 3 | — | 0480-tools-1.js |
| useTool | 31730 | 11 | — | 0480-tools-1.js |
| toolRow | 31741 | 5 | — | 0480-tools-1.js |
| openTools | 31746 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31812 | 2 | — | 0480-tools-1.js |
| PV | 31815 | 23 | — | 0480-tools-1.js |
| PHYS | 31840 | 144 | — | 0480-tools-1.js |
| sigDigits | 31985 | 8 | — | 0480-tools-1.js |
| sigRound | 31995 | 13 | — | 0480-tools-1.js |
| unitShow | 32009 | 1 | — | 0480-tools-1.js |
| supNum | 32010 | 1 | — | 0480-tools-1.js |
| unitDim | 32013 | 8 | — | 0480-tools-1.js |
| physValue | 32023 | 11 | — | 0480-tools-1.js |
| physParse | 32035 | 6 | — | 0480-tools-1.js |
| physSolve | 32042 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32082 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32283 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32284 | 1 | — | 0480-tools-1.js |
| prRng | 32287 | 5 | — | 0480-tools-1.js |
| prGcd | 32292 | 1 | — | 0480-tools-1.js |
| prQ | 32293 | 1 | — | 0480-tools-1.js |
| prQtext | 32294 | 1 | — | 0480-tools-1.js |
| prPoly | 32297 | 9 | — | 0480-tools-1.js |
| prMake | 32307 | 75 | — | 0480-tools-1.js |
| prSteps | 32383 | 1 | — | 0480-tools-1.js |
| prAsk | 32384 | 6 | — | 0480-tools-1.js |
| prAnswer | 32391 | 8 | — | 0480-tools-1.js |
| prParts | 32400 | 7 | — | 0480-tools-1.js |
| prJudge | 32408 | 23 | — | 0480-tools-1.js |
| prHint | 32432 | 11 | — | 0480-tools-1.js |
| prRedo | 32443 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32444 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32445 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32449 | 2 | — | 0480-tools-1.js |
| prIsIT | 32451 | 1 | — | 0480-tools-1.js |
| prSub | 32452 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32453 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32454 | 76 | — | 0480-tools-1.js |
| prAskIT | 32530 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32556 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32568 | 18 | — | 0480-tools-1.js |
| prHintIT | 32587 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32615 | 32 | — | 0480-tools-1.js |
| itGoName | 32763 | 6 | — | 0490-tools-2.js |
| itGo | 32769 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32774 | 23 | — | 0490-tools-2.js |
| openITIndex | 32797 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32811 | 13 | — | 0490-tools-2.js |
| prPrint | 32824 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32834 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32944 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33028 | 1 | — | 0490-tools-2.js |
| cardOf | 33037 | 1 | — | 0490-tools-2.js |
| levelName | 33038 | 1 | — | 0490-tools-2.js |
| openLearn | 33039 | 30 | — | 0490-tools-2.js |
| cardGraph | 33070 | 34 | — | 0490-tools-2.js |
| cardExample | 33107 | 18 | — | 0490-tools-2.js |
| cardSection | 33125 | 1 | — | 0490-tools-2.js |
| symLearned | 33142 | 1 | — | 0490-tools-2.js |
| symDictInto | 33143 | 26 | — | 0490-tools-2.js |
| symExample | 33171 | 5 | — | 0490-tools-2.js |
| symSlider | 33177 | 25 | — | 0490-tools-2.js |
| openSymCard | 33203 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33230 | 33 | — | 0490-tools-2.js |
| openCard | 33264 | 34 | — | 0490-tools-2.js |
| autoArgs | 33299 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33309 | 27 | — | 0490-tools-2.js |
| keyWhere | 33340 | 8 | — | 0490-tools-2.js |
| howShown | 33348 | 1 | — | 0490-tools-2.js |
| howGo | 33349 | 1 | — | 0490-tools-2.js |
| howRow | 33350 | 9 | — | 0490-tools-2.js |
| cardForLine | 33360 | 24 | — | 0490-tools-2.js |
| cardKeys | 33385 | 1 | — | 0490-tools-2.js |
| cardHow | 33390 | 7 | — | 0490-tools-2.js |
| lsE | 33398 | 1 | — | 0490-tools-2.js |
| lsS | 33399 | 1 | — | 0490-tools-2.js |
| lessonFill | 33410 | 10 | — | 0490-tools-2.js |
| prHow | 33421 | 1 | — | 0490-tools-2.js |
| unitSheet | 33424 | 10 | — | 0490-tools-2.js |
| newestLine | 33437 | 1 | — | 0490-tools-2.js |
| openToolId | 33438 | 1 | — | 0490-tools-2.js |
| open3dTry | 33439 | 7 | — | 0490-tools-2.js |
| needLine | 33446 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33447 | 36 | — | 0490-tools-2.js |
| openAppCard | 33483 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33502 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33507 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33515 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33527 | 8 | — | 0500-lists.js |
| openLists | 33535 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33545 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33604 | 2 | — | 0510-result-actions.js |
| copyActs | 33606 | 1 | — | 0510-result-actions.js |
| valueSheet | 33607 | 6 | — | 0510-result-actions.js |
| resultSheet | 33615 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33629 | 7 | — | 0510-result-actions.js |
| keepResult | 33641 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33808 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34010 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34047 | 10 | — | 0520-settings.js |
| fitBar | 34063 | 8 | — | 0520-settings.js |
| fitEntry | 34081 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34097 | 10 | — | 0520-settings.js |
| precisionSheet | 34108 | 14 | — | 0520-settings.js |
| cycle | 34122 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34148 | 5 | — | 0530-about.js |
| shareApp | 34154 | 6 | — | 0530-about.js |
| sendFeedback | 34162 | 9 | — | 0530-about.js |
| openAbout | 34171 | 51 | — | 0530-about.js |
| loadLicenses | 34223 | 10 | — | 0530-about.js |
| openLicenses | 34233 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34263 | 1 | — | 0540-pro.js |
| proPrompt | 34269 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34306 | 5 | — | 0540-pro.js |
| openTerms | 34314 | 1 | — | 0540-pro.js |
| cautionLine | 34320 | 4 | — | 0540-pro.js |
| joinSentences | 34325 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34330 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34342 | 1 | — | 0540-pro.js |
| PRO_LINE | 34344 | 24 | — | 0540-pro.js |
| PRO_INFO | 34369 | 32 | — | 0540-pro.js |
| proFeatures | 34405 | 7 | — | 0540-pro.js |
| proIco | 34435 | 6 | — | 0540-pro.js |
| freeFeatures | 34442 | 6 | — | 0540-pro.js |
| openPro | 34448 | 7 | — | 0540-pro.js |
| proStrip | 34459 | 18 | — | 0540-pro.js |
| fillPro | 34477 | 78 | — | 0540-pro.js |
| buyPro | 34555 | 4 | — | 0540-pro.js |
| restorePro | 34559 | 5 | — | 0540-pro.js |
| proChanged | 34565 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34581 | 30 | — | 0550-export.js |
| plainNumber | 34616 | 4 | — | 0550-export.js |
| clearHistImport | 34628 | 4 | histImport | 0550-export.js |
| importHistory | 34632 | 6 | histImport | 0550-export.js |
| csvContext | 34653 | 6 | — | 0550-export.js |
| readContext | 34659 | 13 | — | 0550-export.js |
| mapSnapshot | 34672 | 1 | — | 0550-export.js |
| fitFormOk | 34677 | 1 | — | 0550-export.js |
| histArith | 34683 | 28 | — | 0550-export.js |
| histValueOk | 34711 | 1 | — | 0550-export.js |
| histDec | 34719 | 1 | — | 0550-export.js |
| histKindCell | 34727 | 1 | — | 0550-export.js |
| histValueCell | 34734 | 1 | — | 0550-export.js |
| histSolFits | 34737 | 9 | — | 0550-export.js |
| histValueFits | 34749 | 21 | — | 0550-export.js |
| histToolFromFile | 34774 | 15 | — | 0550-export.js |
| histKeyExpr | 34790 | 1 | — | 0550-export.js |
| histFromComma | 34792 | 7 | — | 0550-export.js |
| histFromFile | 34803 | 6 | — | 0550-export.js |
| histExprFromFile | 34812 | 4 | — | 0550-export.js |
| histMinute | 34818 | 1 | — | 0550-export.js |
| histFileSame | 34831 | 23 | — | 0550-export.js |
| histAnswerKey | 34857 | 6 | — | 0550-export.js |
| histSameLine | 34866 | 2 | — | 0550-export.js |
| renumberRead | 34872 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34887 | 6 | — | 0550-export.js |
| parseHistoryFile | 34894 | 91 | — | 0550-export.js |
| histCsvKey | 35010 | 1 | — | 0550-export.js |
| readHistoryFile | 35019 | 85 | histPinned | 0550-export.js |
| historyFileText | 35108 | 1 | — | 0550-export.js |
| exportHistory | 35111 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35142 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35147 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35155 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35165 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35171 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35180 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35198 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35228 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35251 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35258 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35293 | 7 | — | 0570-back-pause.js |
| resetKeys | 35304 | 5 | — | 0570-back-pause.js |
| resetSheet | 35309 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35334 | 12 | — | 0570-back-pause.js |
| undoReady | 35348 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35352 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35354 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35357 | 6 | — | 0570-back-pause.js |
| resetAll | 35363 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35393 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35402 | 23 | — | 0570-back-pause.js |
| defsOf | 35425 | 1 | — | 0570-back-pause.js |
| namesGone | 35427 | 10 | — | 0570-back-pause.js |
| putBackLater | 35439 | 7 | — | 0570-back-pause.js |
| resetUndo | 35446 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35507 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35516 | 4 | — | 0570-back-pause.js |
| plainObj | 35520 | 1 | — | 0570-back-pause.js |
| keptInner | 35522 | 1 | — | 0570-back-pause.js |
| nameOk | 35524 | 1 | — | 0570-back-pause.js |
| textOk | 35525 | 1 | — | 0570-back-pause.js |
| defVarOk | 35526 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35527 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35530 | 2 | — | 0570-back-pause.js |
| backupValue | 35533 | 56 | — | 0570-back-pause.js |
| backupCheck | 35592 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35641 | 4 | — | 0570-back-pause.js |
| utf8Size | 35666 | 10 | — | 0570-back-pause.js |
| megabytes | 35676 | 1 | — | 0570-back-pause.js |
| groupedInt | 35677 | 1 | — | 0570-back-pause.js |
| backupOver | 35679 | 35 | — | 0570-back-pause.js |
| backupData | 35715 | 24 | — | 0570-back-pause.js |
| backupExport | 35739 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35776 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35790 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35808 | 13 | — | 0570-back-pause.js |
| backupArrived | 35822 | 7 | — | 0570-back-pause.js |
| backupSheet | 35830 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35860 | 1 | — | 0570-back-pause.js |
| defineEach | 35862 | 12 | — | 0570-back-pause.js |
| backupApply | 35874 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 35923 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35924 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35957 | 3 | — | 0580-boot.js |
| activeSkin | 35960 | 1 | — | 0580-boot.js |
| skinFace | 35962 | 6 | — | 0580-boot.js |
| openSettingAt | 35969 | 8 | — | 0580-boot.js |
| openThemes | 35978 | 5 | — | 0580-boot.js |
| closeSkinTip | 35988 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35989 | 21 | skinTip | 0580-boot.js |
| tellBars | 36013 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36023 | 7 | — | 0580-boot.js |
| addKeyHint | 36031 | 4 | — | 0580-boot.js |
| syncKeyHints | 36035 | 6 | — | 0580-boot.js |
| fitKeyHints | 36043 | 13 | — | 0580-boot.js |
| applyTheme | 36057 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36088 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36112 | 20 | — | 0580-boot.js |
| chooseLanguage | 36135 | 5 | — | 0580-boot.js |
| langAutoLabel | 36141 | 5 | — | 0580-boot.js |
| langAutoNote | 36146 | 1 | — | 0580-boot.js |
| setLanguage | 36147 | 25 | — | 0580-boot.js |
| boot | 36196 | 28 | — | 0580-boot.js |
| startupMark | 36229 | 8 | — | 0580-boot.js |
| startEngine | 36237 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
