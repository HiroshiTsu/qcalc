# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,729、ページの関数の一番上の関数 1,629、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22830 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30687 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29721 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24217 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5081 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22574 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25653 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27597 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13460 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31439 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSettings | 34242 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16384 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24869 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21660 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32487 | 193 | tools | 0480-tools-1.js |
| openWhole | 8843 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18978 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20653 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19744 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16607 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21452 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29321 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11185 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32240 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17170 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25993 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16129 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4560 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15882 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14162 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11346 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1716 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2706 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27831 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1583 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10573 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1723 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2211 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2447 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26163 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7972 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2671 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26291 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29594 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1720 | 48 | 2 | keepLine, releaseKept |
| histSel | 1698 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1725 | 7 | 2 | liveCell, liveCellOff |
| page | 2007 | 7 | 2 | setPage, settingsChanged |
| sugData | 12281 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1700 | 5 | 2 | memAdd, memOp |
| backupTip | 36356 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1698 | 4 | 2 | closeNews, showNews |
| fromBand | 1726 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5050 | 4 | 2 | commit, commitWork |
| ansLater | 554 | 3 | 2 | ansAgain, ansBack |
| committing | 5050 | 3 | 2 | commit, commitWork |
| skinTip | 36421 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1698 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1725 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1796 | 2 | 2 | autoFold, foldKeys |
| refitT | 772 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 853 | 1 | 2 | openSettings, saveSettings |
| livePending | 1724 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5050 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11723 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12281 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35068 | 1 | 2 | clearHistImport, importHistory |
| S | 821 | 81 | 1 | openSettings |
| NF | 892 | 44 | 1 | applyNumFmt |
| commaMode | 892 | 35 | 1 | applyNumFmt |
| engineReady | 3337 | 11 | 1 | startEngine |
| ansNos | 1600 | 9 | 1 | setAnsNos |
| PRO | 1149 | 6 | 1 | proChanged |
| keysFolded | 2255 | 6 | 1 | foldKeys |
| dualKeys | 2211 | 5 | 1 | applyDualKeys |
| histTouching | 1739 | 4 | 1 | histTouchEnd |
| rpnKeys | 2166 | 4 | 1 | buildKeypad |
| digitsSeen | 27035 | 4 | 1 | digitsMark |
| histReveal | 1729 | 3 | 1 | revealHistLine |
| pinch | 1856 | 3 | 1 | bindPinch |
| engineName | 34581 | 3 | 1 | startEngine |
| toastTimer | 344 | 2 | 1 | toast |
| ansFromPage | 564 | 2 | 1 | setAnsFromPage |
| liveRes | 1724 | 2 | 1 | showPreview |
| progEl | 2383 | 2 | 1 | progBand |
| previewTimer | 3337 | 2 | 1 | exprChanged |
| busyTimer | 5050 | 2 | 1 | commitWork |
| flashTimer | 5363 | 2 | 1 | flashRecorded |
| heldTimer | 375 | 1 | 1 | heldNote |
| fitScales | 772 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 334 | 1 | — | 0020-helpers.js |
| trf | 337 | 1 | — | 0020-helpers.js |
| vibrate | 342 | 1 | — | 0020-helpers.js |
| toast | 347 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 376 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 381 | 4 | — | 0020-helpers.js |
| copyText | 387 | 4 | — | 0020-helpers.js |
| openUrl | 391 | 4 | — | 0020-helpers.js |
| manualLang | 405 | 1 | — | 0020-helpers.js |
| manualUrl | 406 | 1 | — | 0020-helpers.js |
| manualPdf | 407 | 1 | — | 0020-helpers.js |
| loadManual | 408 | 11 | — | 0020-helpers.js |
| openManualWeb | 420 | 4 | — | 0020-helpers.js |
| openManual | 425 | 13 | — | 0020-helpers.js |
| renderManual | 438 | 32 | — | 0020-helpers.js |
| manualGo | 470 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 570 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 750 | 1 | — | 0040-settings.js |
| clampText | 751 | 1 | — | 0040-settings.js |
| textFactor | 752 | 1 | — | 0040-settings.js |
| textScale | 753 | 1 | — | 0040-settings.js |
| histScale | 754 | 1 | — | 0040-settings.js |
| wrapMode | 762 | 1 | — | 0040-settings.js |
| wrapChars | 763 | 1 | — | 0040-settings.js |
| applyWrap | 764 | 5 | — | 0040-settings.js |
| applyTextSize | 773 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 789 | 5 | refitT | 0040-settings.js |
| setTextFactor | 796 | 8 | — | 0040-settings.js |
| saveSettings | 854 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 874 | 4 | — | 0050-number-format.js |
| localeFormat | 881 | 11 | — | 0050-number-format.js |
| groupLike | 899 | 14 | — | 0050-number-format.js |
| applyNumFmt | 914 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 946 | 14 | — | 0050-number-format.js |
| isDigit | 960 | 1 | — | 0050-number-format.js |
| ungroupDots | 966 | 5 | — | 0050-number-format.js |
| toInternal | 971 | 10 | — | 0050-number-format.js |
| basedPoint | 982 | 1 | — | 0050-number-format.js |
| toDisplay | 985 | 1 | — | 0050-number-format.js |
| answerDisplay | 987 | 1 | — | 0050-number-format.js |
| withSigns | 988 | 9 | — | 0050-number-format.js |
| mathSource | 1014 | 13 | — | 0050-number-format.js |
| commaMath | 1028 | 17 | — | 0050-number-format.js |
| decSign | 1046 | 1 | — | 0050-number-format.js |
| digitSpaces | 1058 | 23 | — | 0050-number-format.js |
| groupedRun | 1084 | 11 | — | 0050-number-format.js |
| barsProblem | 1098 | 5 | — | 0050-number-format.js |
| formatProblem | 1104 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1150 | 8 | — | 0060-pro.js |
| proOffered | 1158 | 1 | — | 0060-pro.js |
| hasPro | 1159 | 1 | — | 0060-pro.js |
| proGate | 1230 | 6 | — | 0060-pro.js |
| maxPrecision | 1236 | 1 | — | 0060-pro.js |
| try3dLeft | 1246 | 4 | — | 0060-pro.js |
| can3d | 1250 | 1 | — | 0060-pro.js |
| may3d | 1252 | 1 | — | 0060-pro.js |
| open3dOk | 1254 | 6 | — | 0060-pro.js |
| startTry3d | 1260 | 6 | — | 0060-pro.js |
| endTry3d | 1267 | 7 | — | 0060-pro.js |
| showTry3d | 1274 | 1 | — | 0060-pro.js |
| trycadLeft | 1279 | 1 | — | 0060-pro.js |
| trycadMark | 1283 | 1 | — | 0060-pro.js |
| trycadWasOn | 1284 | 1 | — | 0060-pro.js |
| cadOk | 1285 | 12 | — | 0060-pro.js |
| endTrycad | 1297 | 6 | — | 0060-pro.js |
| left3d | 1305 | 6 | — | 0060-pro.js |
| reviewApi | 1335 | 4 | — | 0060-pro.js |
| reviewRec | 1339 | 1 | — | 0060-pro.js |
| installTime | 1347 | 6 | — | 0060-pro.js |
| reviewWhy | 1354 | 22 | — | 0060-pro.js |
| reviewMoment | 1377 | 6 | — | 0060-pro.js |
| askReview | 1383 | 6 | — | 0060-pro.js |
| reviewNote | 1389 | 1 | — | 0060-pro.js |
| noteUse | 1395 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1400 | 9 | — | 0060-pro.js |
| reviewDone | 1410 | 7 | — | 0060-pro.js |
| decimalsOnly | 1424 | 1 | — | 0060-pro.js |
| optsFor | 1425 | 4 | — | 0060-pro.js |
| addNotes | 1432 | 4 | — | 0060-pro.js |
| exactBeside | 1439 | 4 | — | 0060-pro.js |
| plainerForms | 1443 | 17 | — | 0060-pro.js |
| engineOpts | 1460 | 7 | — | 0060-pro.js |
| timeLimit | 1490 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1508 | 14 | — | 0070-history.js |
| histLineCheck | 1548 | 16 | — | 0070-history.js |
| validAnsNo | 1564 | 1 | — | 0070-history.js |
| histNoOf | 1582 | 1 | — | 0070-history.js |
| numberLines | 1585 | 6 | histNo | 0070-history.js |
| ansSkip | 1599 | 1 | — | 0070-history.js |
| setAnsNos | 1608 | 4 | ansNos | 0070-history.js |
| ansOf | 1614 | 13 | — | 0070-history.js |
| ansFollowHistory | 1629 | 12 | — | 0070-history.js |
| ansNowIndex | 1642 | 6 | — | 0070-history.js |
| ansNowAt | 1649 | 6 | — | 0070-history.js |
| toAsk | 1670 | 1 | — | 0070-history.js |
| askUses | 1671 | 16 | — | 0070-history.js |
| saveHistoryNow | 1688 | 1 | — | 0070-history.js |
| trimHistory | 1691 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1750 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1756 | 1 | — | 0080-elements-1.js |
| histUser | 1757 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1758 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1784 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1799 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1810 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1832 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1838 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1857 | 1 | — | 0080-elements-1.js |
| pinchApply | 1860 | 9 | — | 0080-elements-1.js |
| freezeLong | 1873 | 9 | — | 0080-elements-1.js |
| thawLong | 1882 | 1 | — | 0080-elements-1.js |
| bindPinch | 1883 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1993 | 1 | — | 0080-elements-1.js |
| makeKey | 2032 | 44 | — | 0080-elements-1.js |
| bindPress | 2079 | 26 | — | 0080-elements-1.js |
| openVarPop | 2108 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2122 | 1 | — | 0080-elements-1.js |
| symPage | 2126 | 23 | — | 0080-elements-1.js |
| symFields | 2150 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2167 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2213 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2236 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2237 | 12 | — | 0080-elements-1.js |
| foldKeys | 2256 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2272 | 35 | — | 0080-elements-1.js |
| setPage | 2307 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2320 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2333 | 9 | — | 0080-elements-1.js |
| progOn | 2353 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2354 | 4 | — | 0080-elements-1.js |
| progType | 2359 | 7 | — | 0080-elements-1.js |
| progInt | 2367 | 5 | — | 0080-elements-1.js |
| progParts | 2372 | 11 | — | 0080-elements-1.js |
| progBand | 2384 | 10 | progEl | 0080-elements-1.js |
| progSave | 2394 | 1 | — | 0080-elements-1.js |
| rpnClean | 2410 | 10 | — | 0080-elements-1.js |
| rpnItem | 2421 | 8 | — | 0080-elements-1.js |
| rpnLine | 2430 | 1 | — | 0080-elements-1.js |
| rpnFill | 2432 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2439 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2446 | 1 | — | 0080-elements-1.js |
| rpnSave | 2448 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2449 | 1 | — | 0080-elements-1.js |
| rpnKey | 2453 | 7 | — | 0080-elements-1.js |
| rpnArg | 2463 | 14 | — | 0080-elements-1.js |
| rpnWork | 2480 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2490 | 1 | — | 0080-elements-1.js |
| rpnTake | 2491 | 15 | — | 0080-elements-1.js |
| rpnOp | 2506 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2531 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2542 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2553 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2559 | 7 | — | 0080-elements-1.js |
| rpnShown | 2570 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2583 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2614 | 6 | — | 0080-elements-1.js |
| progRefresh | 2621 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2626 | 37 | — | 0080-elements-1.js |
| offerUndo | 2672 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2677 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2695 | 8 | — | 0080-elements-1.js |
| tgt | 2707 | 1 | — | 0080-elements-1.js |
| targetChanged | 2708 | 1 | — | 0080-elements-1.js |
| boxSelected | 2710 | 1 | — | 0080-elements-1.js |
| insert | 2711 | 32 | — | 0080-elements-1.js |
| naturalKey | 2748 | 17 | — | 0080-elements-1.js |
| naturalMove | 2767 | 11 | — | 0080-elements-1.js |
| mlOn | 2785 | 1 | — | 0080-elements-1.js |
| mlSetup | 2796 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2825 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2827 | 1 | — | 0080-elements-1.js |
| mlFromField | 2830 | 12 | — | 0080-elements-1.js |
| mlChanged | 2843 | 12 | — | 0080-elements-1.js |
| mlWords | 2856 | 5 | — | 0080-elements-1.js |
| mlTeX | 2866 | 15 | — | 0080-elements-1.js |
| mlInsert | 2882 | 11 | — | 0080-elements-1.js |
| mlAction | 2894 | 9 | — | 0080-elements-1.js |
| action | 2903 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2993 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3111 | 14 | — | 0080-elements-1.js |
| autosize | 3125 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3147 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3154 | 15 | — | 0080-elements-1.js |
| revealX | 3169 | 15 | — | 0080-elements-1.js |
| focusExpr | 3184 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3202 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3242 | 1 | — | 0086-key-modes.js |
| kmParen | 3244 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3250 | 5 | — | 0086-key-modes.js |
| kmPlace | 3257 | 4 | — | 0086-key-modes.js |
| kmBuild | 3261 | 15 | — | 0086-key-modes.js |
| kmSet | 3276 | 4 | — | 0086-key-modes.js |
| kmSync | 3281 | 18 | — | 0086-key-modes.js |
| kmLeave | 3300 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3304 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3320 | 7 | — | 0090-elements-2.js |
| normalizeField | 3327 | 7 | — | 0090-elements-2.js |
| noteField | 3344 | 9 | — | 0090-elements-2.js |
| stepField | 3353 | 13 | — | 0090-elements-2.js |
| syncTyping | 3368 | 1 | — | 0090-elements-2.js |
| exprChanged | 3369 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3390 | 1 | — | 0090-elements-2.js |
| asRead | 3391 | 1 | — | 0090-elements-2.js |
| treeProblem | 3393 | 16 | — | 0090-elements-2.js |
| isOpen | 3410 | 1 | — | 0090-elements-2.js |
| updateMathView | 3414 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3444 | 8 | — | 0090-elements-2.js |
| mathMarks | 3455 | 9 | — | 0090-elements-2.js |
| naturalSource | 3467 | 8 | — | 0090-elements-2.js |
| revealAt | 3475 | 10 | — | 0090-elements-2.js |
| revealIn | 3486 | 5 | — | 0090-elements-2.js |
| inputNotes | 3523 | 74 | — | 0090-elements-2.js |
| withNotes | 3599 | 10 | — | 0090-elements-2.js |
| previewFor | 3611 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3636 | 9 | — | 0090-elements-2.js |
| previewRefs | 3648 | 9 | — | 0090-elements-2.js |
| runPreview | 3657 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3694 | 16 | — | 0090-elements-2.js |
| shownText | 3711 | 6 | — | 0090-elements-2.js |
| displayResult | 3717 | 6 | — | 0090-elements-2.js |
| copyResultText | 3725 | 5 | — | 0090-elements-2.js |
| latexOf | 3733 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3767 | 20 | — | 0090-elements-2.js |
| ungroupText | 3789 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3795 | 4 | — | 0090-elements-2.js |
| resultText | 3799 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3810 | 40 | — | 0090-elements-2.js |
| supText | 3863 | 1 | — | 0090-elements-2.js |
| topApprox | 3865 | 13 | — | 0090-elements-2.js |
| resultLines | 3879 | 7 | — | 0090-elements-2.js |
| hasUnits | 3887 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3893 | 7 | — | 0090-elements-2.js |
| numberNodes | 3903 | 41 | — | 0090-elements-2.js |
| plainInto | 3945 | 14 | — | 0090-elements-2.js |
| groupText | 3965 | 14 | — | 0090-elements-2.js |
| mathWords | 3983 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4047 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4078 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4115 | 7 | — | 0090-elements-2.js |
| showResult | 4122 | 20 | — | 0090-elements-2.js |
| showReply | 4142 | 1 | — | 0090-elements-2.js |
| fitLines | 4145 | 33 | — | 0090-elements-2.js |
| isMathWord | 4181 | 1 | — | 0090-elements-2.js |
| mathResult | 4184 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4324 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4325 | 6 | — | 0090-elements-2.js |
| localMessage | 4331 | 13 | — | 0090-elements-2.js |
| sayable | 4352 | 1 | — | 0090-elements-2.js |
| POLE | 4353 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4354 | 1 | — | 0090-elements-2.js |
| typedCall | 4356 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4360 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4371 | 1 | — | 0100-giac-1.js |
| casKind | 4375 | 4 | — | 0100-giac-1.js |
| lateReply | 4379 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4381 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4392 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4393 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4403 | 7 | — | 0100-giac-1.js |
| casHint | 4411 | 13 | — | 0100-giac-1.js |
| casLoad | 4427 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4431 | 9 | — | 0100-giac-1.js |
| casFailText | 4442 | 1 | — | 0100-giac-1.js |
| casPlain | 4449 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4450 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4455 | 6 | — | 0100-giac-1.js |
| casChecks | 4464 | 1 | — | 0100-giac-1.js |
| casSame | 4465 | 1 | — | 0100-giac-1.js |
| casClose | 4465 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4466 | 1 | — | 0100-giac-1.js |
| casCheck | 4466 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4473 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4503 | 21 | — | 0100-giac-1.js |
| casAngled | 4529 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4535 | 12 | — | 0100-giac-1.js |
| casSigned | 4550 | 9 | — | 0100-giac-1.js |
| casTry | 4560 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4706 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4729 | 64 | — | 0100-giac-1.js |
| whyNone | 4794 | 6 | — | 0100-giac-1.js |
| topArgs | 4801 | 10 | — | 0100-giac-1.js |
| orderNote | 4813 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4816 | 1 | — | 0100-giac-1.js |
| engineForm | 4817 | 1 | — | 0100-giac-1.js |
| exactAgain | 4828 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4839 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4877 | 15 | — | 0100-giac-1.js |
| quantityName | 4892 | 1 | — | 0100-giac-1.js |
| dimText | 4894 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4906 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4911 | 25 | — | 0100-giac-1.js |
| showPreview | 4944 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4956 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4957 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4958 | 36 | — | 0100-giac-1.js |
| inchHint | 4997 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5008 | 1 | — | 0100-giac-1.js |
| symbolNote | 5011 | 20 | — | 0100-giac-1.js |
| inchNote | 5031 | 11 | — | 0100-giac-1.js |
| cutMessage | 5043 | 6 | — | 0100-giac-1.js |
| commit | 5062 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5078 | 3 | — | 0100-giac-1.js |
| commitWork | 5081 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5357 | 1 | — | 0100-giac-1.js |
| keptStale | 5358 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5360 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5364 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5371 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5417 | 19 | — | 0100-giac-1.js |
| releaseKept | 5438 | 31 | kept | 0100-giac-1.js |
| keptCut | 5475 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5526 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5550 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5560 | 16 | — | 0100-giac-1.js |
| definitionMade | 5576 | 24 | — | 0100-giac-1.js |
| setInput | 5600 | 11 | — | 0100-giac-1.js |
| hasAns | 5617 | 1 | — | 0110-giac-2.js |
| ansResolved | 5618 | 14 | — | 0110-giac-2.js |
| ansAgain | 5637 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5661 | 7 | — | 0110-giac-2.js |
| announce | 5693 | 7 | — | 0110-giac-2.js |
| formBoxes | 5726 | 1 | — | 0110-giac-2.js |
| cfRow | 5728 | 1 | — | 0110-giac-2.js |
| cfCol | 5729 | 1 | — | 0110-giac-2.js |
| cfOp | 5730 | 1 | — | 0110-giac-2.js |
| cfBig | 5731 | 1 | — | 0110-giac-2.js |
| cfT | 5732 | 1 | — | 0110-giac-2.js |
| cfLbl | 5733 | 1 | — | 0110-giac-2.js |
| textWidth | 5833 | 1 | — | 0110-giac-2.js |
| cfTeX | 5835 | 1 | — | 0110-giac-2.js |
| renderTeX | 5836 | 4 | — | 0110-giac-2.js |
| scanBox | 5844 | 11 | — | 0110-giac-2.js |
| boxText | 5856 | 5 | — | 0110-giac-2.js |
| isName | 5861 | 1 | — | 0110-giac-2.js |
| asUnknown | 5864 | 5 | — | 0110-giac-2.js |
| formUnknown | 5872 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5874 | 9 | — | 0110-giac-2.js |
| formVar | 5884 | 5 | — | 0110-giac-2.js |
| formValue | 5889 | 10 | — | 0110-giac-2.js |
| eqNames | 5900 | 4 | — | 0110-giac-2.js |
| countEq | 5904 | 1 | — | 0110-giac-2.js |
| formProblems | 5906 | 36 | — | 0110-giac-2.js |
| formMissing | 5943 | 9 | — | 0110-giac-2.js |
| openForm | 5953 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6076 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6138 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6162 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6212 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6216 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6251 | 7 | — | 0110-giac-2.js |
| showCellPos | 6258 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6263 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6291 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6301 | 1 | — | 0110-giac-2.js |
| buildEquations | 6302 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6336 | 2 | — | 0110-giac-2.js |
| removeEquation | 6338 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6349 | 6 | — | 0110-giac-2.js |
| eqSide | 6356 | 5 | — | 0110-giac-2.js |
| solveExpr | 6361 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6375 | 4 | — | 0110-giac-2.js |
| closeForm | 6379 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6391 | 4 | — | 0110-giac-2.js |
| focusBox | 6398 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6407 | 11 | — | 0110-giac-2.js |
| formEnter | 6421 | 17 | — | 0110-giac-2.js |
| formChanged | 6438 | 68 | — | 0110-giac-2.js |
| revealResult | 6510 | 14 | — | 0110-giac-2.js |
| formInsert | 6525 | 17 | — | 0110-giac-2.js |
| formCalculate | 6542 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6575 | 8 | — | 0110-giac-2.js |
| formRestore | 6583 | 8 | — | 0110-giac-2.js |
| formRemember | 6592 | 19 | — | 0110-giac-2.js |
| keepDraft | 6614 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6619 | 5 | — | 0110-giac-2.js |
| formStep | 6625 | 14 | — | 0110-giac-2.js |
| formClear | 6639 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6650 | 23 | — | 0110-giac-2.js |
| matrixCells | 6674 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6684 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6697 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6714 | 11 | — | 0110-giac-2.js |
| pasteValue | 6727 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6735 | 10 | — | 0110-giac-2.js |
| pastedValues | 6746 | 12 | — | 0110-giac-2.js |
| pasteText | 6760 | 6 | — | 0110-giac-2.js |
| clipApi | 6769 | 1 | — | 0110-giac-2.js |
| clipShow | 6772 | 4 | — | 0110-giac-2.js |
| clipLook | 6776 | 8 | — | 0110-giac-2.js |
| clipPaste | 6784 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6797 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6864 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6873 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6902 | 27 | — | 0110-giac-2.js |
| parseBlock | 6929 | 17 | — | 0110-giac-2.js |
| formPaste | 6946 | 42 | — | 0110-giac-2.js |
| splitTop | 6990 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7001 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7044 | 9 | — | 0110-giac-2.js |
| hasX | 7059 | 1 | — | 0110-giac-2.js |
| r6 | 7060 | 1 | — | 0110-giac-2.js |
| eqVars | 7061 | 4 | — | 0110-giac-2.js |
| formGraphable | 7065 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7085 | 12 | — | 0110-giac-2.js |
| around | 7097 | 1 | — | 0110-giac-2.js |
| pairText | 7098 | 1 | — | 0110-giac-2.js |
| formGraph | 7099 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7183 | 11 | — | 0120-giac-3.js |
| plotSystem | 7195 | 15 | — | 0120-giac-3.js |
| matrixRows | 7221 | 15 | — | 0120-giac-3.js |
| graphRoute | 7236 | 39 | — | 0120-giac-3.js |
| graphOf | 7275 | 23 | — | 0120-giac-3.js |
| graphLabel | 7299 | 2 | — | 0120-giac-3.js |
| plottable | 7306 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7315 | 1 | — | 0120-giac-3.js |
| beforeClose | 7317 | 4 | — | 0120-giac-3.js |
| selectBox | 7323 | 17 | — | 0120-giac-3.js |
| firstPart | 7342 | 1 | — | 0120-giac-3.js |
| referenceParts | 7356 | 1 | — | 0120-giac-3.js |
| referenceText | 7357 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7358 | 1 | — | 0120-giac-3.js |
| lineRefs | 7360 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7361 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7388 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7390 | 20 | — | 0120-giac-3.js |
| putAns | 7413 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7424 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7426 | 1 | — | 0120-giac-3.js |
| rowValue | 7457 | 8 | — | 0120-giac-3.js |
| insertText | 7468 | 1 | — | 0120-giac-3.js |
| wrapValue | 7469 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7472 | 7 | — | 0120-giac-3.js |
| roundHowText | 7480 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7486 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7492 | 1 | — | 0120-giac-3.js |
| sureZeros | 7497 | 5 | — | 0120-giac-3.js |
| farFrom | 7503 | 8 | — | 0120-giac-3.js |
| halfUlp | 7512 | 1 | — | 0120-giac-3.js |
| keptValue | 7520 | 7 | — | 0120-giac-3.js |
| applyUnc | 7529 | 1 | — | 0120-giac-3.js |
| settlePM | 7534 | 1 | — | 0120-giac-3.js |
| settleUnc | 7539 | 22 | — | 0120-giac-3.js |
| pmRight | 7578 | 1 | — | 0120-giac-3.js |
| lossKind | 7579 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7594 | 1 | — | 0120-giac-3.js |
| lossFound | 7597 | 18 | — | 0120-giac-3.js |
| settleLoss | 7617 | 34 | — | 0120-giac-3.js |
| lossPreview | 7653 | 6 | — | 0120-giac-3.js |
| decParts | 7661 | 1 | — | 0120-giac-3.js |
| sigDigits | 7663 | 1 | — | 0120-giac-3.js |
| roundSig | 7665 | 1 | — | 0120-giac-3.js |
| decAgree | 7667 | 1 | — | 0120-giac-3.js |
| curPrecision | 7669 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7673 | 1 | — | 0120-giac-3.js |
| ansBack | 7689 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7707 | 1 | — | 0120-giac-3.js |
| bigGet | 7713 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7716 | 1 | — | 0120-giac-3.js |
| bigTried | 7717 | 1 | — | 0120-giac-3.js |
| hpGet | 7718 | 1 | — | 0120-giac-3.js |
| selUnc | 7722 | 5 | — | 0120-giac-3.js |
| lineUsable | 7728 | 1 | — | 0120-giac-3.js |
| refApprox | 7730 | 6 | — | 0120-giac-3.js |
| refineRefs | 7740 | 36 | — | 0120-giac-3.js |
| askExact | 7782 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7790 | 10 | — | 0120-giac-3.js |
| knowSure | 7802 | 26 | — | 0120-giac-3.js |
| sureRefs | 7829 | 1 | — | 0120-giac-3.js |
| lineAgain | 7835 | 1 | — | 0120-giac-3.js |
| ungrouped | 7836 | 1 | — | 0120-giac-3.js |
| bigExact | 7837 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7878 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7890 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7896 | 4 | — | 0120-giac-3.js |
| insertResult | 7901 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7939 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7948 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7950 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7956 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7957 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7965 | 1 | — | 0120-giac-3.js |
| renderHistory | 7973 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8012 | 4 | — | 0120-giac-3.js |
| drawOlder | 8016 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8031 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8035 | 12 | — | 0120-giac-3.js |
| historyItem | 8048 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8111 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8137 | 16 | — | 0120-giac-3.js |
| oneItems | 8159 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8160 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8161 | 11 | — | 0120-giac-3.js |
| oneLines | 8172 | 14 | — | 0120-giac-3.js |
| edgeFade | 8188 | 6 | — | 0120-giac-3.js |
| fadeSel | 8198 | 1 | — | 0120-giac-3.js |
| fadesIn | 8199 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8212 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8221 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8247 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8298 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8299 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8307 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8341 | 93 | — | 0120-giac-3.js |
| functionOfX | 8437 | 8 | — | 0120-giac-3.js |
| outerParens | 8446 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8465 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8524 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8534 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8544 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8557 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8561 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8573 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8575 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8588 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8591 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8611 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8617 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8618 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8625 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8655 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8656 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8660 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8678 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8796 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8843 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9029 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9091 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9123 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9144 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10258 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10272 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10275 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10281 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10282 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10299 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10303 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10304 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10316 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10326 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10388 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10428 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10557 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10599 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10606 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10607 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10619 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10620 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10621 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10622 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10628 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10654 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10662 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10728 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10770 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10779 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10788 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10797 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10807 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10821 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10837 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10842 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10854 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10855 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10857 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10860 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10866 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10879 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10880 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10882 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10889 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10907 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10918 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10923 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10937 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10952 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10966 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10967 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11016 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11018 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11061 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11079 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11087 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11108 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11109 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11121 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11137 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11171 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11185 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11338 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11347 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11365 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11374 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11395 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11401 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11422 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11428 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11438 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11453 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11485 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11490 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11529 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11558 | 17 | — | 0150-a-line-of-the.js |
| panel | 11577 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11622 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11695 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11703 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11724 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11729 | 14 | — | 0160-examples.js |
| runStarter | 11743 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11753 | 1 | — | 0160-examples.js |
| useExample | 11895 | 5 | — | 0160-examples.js |
| openExamples | 11900 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11934 | 30 | — | 0170-catalogs.js |
| addRegionCurrency | 11970 | 7 | — | 0170-catalogs.js |
| catName | 12014 | 1 | — | 0170-catalogs.js |
| openCatalog | 12133 | 73 | — | 0170-catalogs.js |
| localName | 12211 | 6 | — | 0170-catalogs.js |
| catalogRow | 12217 | 35 | — | 0170-catalogs.js |
| functionTemplate | 12254 | 11 | — | 0170-catalogs.js |
| useItem | 12265 | 5 | — | 0170-catalogs.js |
| unitText | 12307 | 5 | — | 0170-catalogs.js |
| loadSugData | 12312 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12319 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12347 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12363 | 15 | — | 0170-catalogs.js |
| unitsIn | 12380 | 14 | — | 0170-catalogs.js |
| unitNote | 12394 | 1 | — | 0170-catalogs.js |
| conversionChips | 12429 | 13 | — | 0170-catalogs.js |
| nameChips | 12444 | 40 | — | 0170-catalogs.js |
| unitCategory | 12485 | 4 | — | 0170-catalogs.js |
| showSuggest | 12489 | 11 | — | 0170-catalogs.js |
| applySuggest | 12501 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12522 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12564 | 62 | — | 0170-catalogs.js |
| argContext | 12632 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12650 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12686 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12714 | 1 | — | 0180-plot.js |
| topParts | 12716 | 12 | — | 0180-plot.js |
| topEquals | 12729 | 9 | — | 0180-plot.js |
| lineItems | 12741 | 28 | — | 0180-plot.js |
| equal2dKey | 12773 | 1 | — | 0180-plot.js |
| equal2dFor | 12774 | 9 | — | 0180-plot.js |
| plotItems | 12783 | 7 | — | 0180-plot.js |
| itemDefines | 12793 | 1 | — | 0180-plot.js |
| boxKind | 12808 | 1 | — | 0180-plot.js |
| tRange | 12810 | 1 | — | 0180-plot.js |
| sampleCurve | 12812 | 27 | — | 0180-plot.js |
| marchCells | 12841 | 48 | — | 0180-plot.js |
| gridAxis | 12889 | 1 | — | 0180-plot.js |
| computeImplicit | 12891 | 50 | — | 0180-plot.js |
| implicitWindow | 12942 | 8 | — | 0180-plot.js |
| shownExpr | 12953 | 1 | — | 0180-plot.js |
| setItems | 12954 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12994 | 1 | — | 0190-sliders.js |
| sliderLetters | 12996 | 10 | — | 0190-sliders.js |
| withSliders | 13007 | 7 | — | 0190-sliders.js |
| sliderOf | 13017 | 9 | — | 0190-sliders.js |
| sliderSet | 13026 | 5 | — | 0190-sliders.js |
| sliderValues | 13031 | 5 | — | 0190-sliders.js |
| sliderShown | 13036 | 1 | — | 0190-sliders.js |
| sliderBox | 13039 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13167 | 22 | — | 0190-sliders.js |
| sliderGif | 13191 | 39 | — | 0190-sliders.js |
| frameWithBand | 13231 | 12 | — | 0190-sliders.js |
| closedCurve | 13245 | 6 | — | 0190-sliders.js |
| selfCrossings | 13257 | 35 | — | 0190-sliders.js |
| crossesItself | 13292 | 38 | — | 0190-sliders.js |
| overlapShare | 13333 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13369 | 1 | — | 0190-sliders.js |
| curveValue | 13370 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13386 | 23 | — | 0190-sliders.js |
| computeCurves | 13409 | 12 | — | 0190-sliders.js |
| curvesBox | 13422 | 8 | — | 0190-sliders.js |
| drawCurves | 13430 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13450 | 10 | — | 0190-sliders.js |
| openPlot | 13460 | 207 | — | 0190-sliders.js |
| openPlotWith | 13675 | 30 | — | 0190-sliders.js |
| askEngine | 13710 | 4 | — | 0190-sliders.js |
| askNumber | 13719 | 4 | — | 0190-sliders.js |
| askText | 13725 | 1 | — | 0190-sliders.js |
| withoutC | 13729 | 8 | — | 0190-sliders.js |
| applyPending | 13738 | 45 | — | 0190-sliders.js |
| compute | 13783 | 98 | — | 0190-sliders.js |
| autoView | 13881 | 50 | — | 0190-sliders.js |
| ctlRoom | 13932 | 4 | — | 0190-sliders.js |
| withoutRoom | 13937 | 5 | — | 0190-sliders.js |
| gifRoom | 13943 | 5 | — | 0190-sliders.js |
| niceStep | 13948 | 6 | — | 0190-sliders.js |
| engineNum | 13955 | 3 | — | 0190-sliders.js |
| fmt | 13959 | 7 | — | 0190-sliders.js |
| gridValues | 13968 | 8 | — | 0190-sliders.js |
| viewOk | 13977 | 4 | — | 0190-sliders.js |
| draw | 13981 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14092 | 27 | — | 0190-sliders.js |
| shortValue | 14121 | 10 | — | 0190-sliders.js |
| zoom | 14131 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14162 | 134 | — | 0190-sliders.js |
| showPoint | 14296 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14322 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14370 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14371 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14376 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14392 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14396 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14397 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14412 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14441 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14451 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14472 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14524 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14528 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14529 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14531 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14535 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14546 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14557 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14567 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14593 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14609 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14630 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14637 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14644 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14663 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14681 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14683 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14696 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14723 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14725 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14730 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14743 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14751 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14753 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14773 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14796 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14802 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14809 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14828 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14859 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14871 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14884 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14886 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14891 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14897 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14898 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14900 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14901 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14908 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14919 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14947 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15015 | 62 | — | 0230-area.js |
| syncAreaBox | 15078 | 8 | — | 0230-area.js |
| setAreaOpen | 15088 | 11 | — | 0230-area.js |
| revToggled | 15101 | 11 | — | 0230-area.js |
| revFailed | 15120 | 6 | — | 0230-area.js |
| revLit | 15126 | 1 | — | 0230-area.js |
| revTo3d | 15127 | 25 | — | 0230-area.js |
| revHint | 15154 | 13 | — | 0230-area.js |
| revReady | 15169 | 7 | — | 0230-area.js |
| buildShapes | 15180 | 27 | — | 0230-area.js |
| buildShapes2d | 15207 | 1 | — | 0230-area.js |
| drawShape2d | 15210 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15222 | 23 | — | 0230-area.js |
| areaG | 15245 | 1 | — | 0230-area.js |
| areaTyped | 15249 | 1 | — | 0230-area.js |
| areaPairChanged | 15250 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15322 | 16 | — | 0230-area.js |
| findCrossings | 15342 | 35 | — | 0230-area.js |
| crossingsOver | 15380 | 12 | — | 0230-area.js |
| niceNumber | 15394 | 14 | — | 0230-area.js |
| short | 15408 | 1 | — | 0230-area.js |
| splitRoots | 15410 | 8 | — | 0230-area.js |
| computeArea | 15421 | 11 | — | 0230-area.js |
| areaNotDrawn | 15433 | 10 | — | 0230-area.js |
| areaKey | 15444 | 4 | — | 0230-area.js |
| showAreaMode | 15448 | 7 | — | 0230-area.js |
| setAreaMode | 15455 | 11 | — | 0230-area.js |
| revealArea | 15467 | 9 | — | 0230-area.js |
| computeAreaOnly | 15477 | 75 | — | 0230-area.js |
| seriesY | 15554 | 11 | — | 0230-area.js |
| drawArea | 15565 | 88 | — | 0230-area.js |
| fmtK | 15654 | 5 | — | 0230-area.js |
| revState | 15660 | 4 | — | 0230-area.js |
| revUndoable | 15664 | 12 | — | 0230-area.js |
| revRestore | 15676 | 7 | — | 0230-area.js |
| revOpen | 15684 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15703 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15704 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15706 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15711 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15723 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15726 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15741 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15775 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15782 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15790 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15811 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15821 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15825 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15880 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15882 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16020 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16047 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16129 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16273 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16305 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16318 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16334 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16335 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16337 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16349 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16362 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16369 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16373 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16384 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16590 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16607 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16772 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16790 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16793 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16817 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16837 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16844 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16869 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16882 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16948 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17061 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17096 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17109 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17139 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17161 | 1 | — | 0260-volume.js |
| shapeTo3d | 17163 | 7 | — | 0260-volume.js |
| buildVolume3d | 17170 | 143 | — | 0260-volume.js |
| volumeAuto | 17315 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17327 | 6 | — | 0260-volume.js |
| drawSphere | 17335 | 26 | — | 0260-volume.js |
| clearVolume | 17362 | 8 | — | 0260-volume.js |
| setVolumeShade | 17372 | 15 | — | 0260-volume.js |
| solidNow | 17395 | 7 | — | 0260-volume.js |
| showSolidValues | 17402 | 17 | — | 0260-volume.js |
| solidRefresh | 17420 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17425 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17432 | 30 | — | 0260-volume.js |
| volumeSetup | 17463 | 10 | — | 0260-volume.js |
| realRegion | 17483 | 10 | — | 0260-volume.js |
| findRealRegion | 17493 | 58 | — | 0260-volume.js |
| signChanges | 17552 | 9 | — | 0260-volume.js |
| polar | 17561 | 1 | — | 0260-volume.js |
| regionExpr | 17564 | 6 | — | 0260-volume.js |
| regionNumeric | 17572 | 10 | — | 0260-volume.js |
| regionDigits | 17583 | 1 | — | 0260-volume.js |
| regionExact | 17589 | 1 | — | 0260-volume.js |
| regionIntegral | 17592 | 9 | — | 0260-volume.js |
| aboutValue | 17602 | 1 | — | 0260-volume.js |
| computeVolume | 17605 | 32 | — | 0260-volume.js |
| encOffer | 17640 | 9 | — | 0260-volume.js |
| computeSurface | 17651 | 64 | — | 0260-volume.js |
| encD | 17738 | 1 | — | 0260-volume.js |
| encGrid | 17740 | 5 | — | 0260-volume.js |
| encParts | 17746 | 22 | — | 0260-volume.js |
| encEdge | 17770 | 14 | — | 0260-volume.js |
| nearSimples | 17785 | 12 | — | 0260-volume.js |
| nearSimple | 17797 | 1 | — | 0260-volume.js |
| shiftSq | 17799 | 1 | — | 0260-volume.js |
| encValues | 17801 | 1 | — | 0260-volume.js |
| encRound | 17803 | 39 | — | 0260-volume.js |
| encRect | 17844 | 33 | — | 0260-volume.js |
| encSum | 17879 | 28 | — | 0260-volume.js |
| encNumeric | 17909 | 6 | — | 0260-volume.js |
| encText | 17916 | 12 | — | 0260-volume.js |
| encExpr | 17930 | 13 | — | 0260-volume.js |
| encIntegral | 17945 | 20 | — | 0260-volume.js |
| encRegion | 17968 | 34 | — | 0260-volume.js |
| computeEnclosed | 18003 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18093 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18094 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18107 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18119 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18140 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18142 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18242 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18315 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18332 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18332 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18334 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18341 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18356 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18364 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18370 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18404 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18414 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18426 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18510 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18516 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18525 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18597 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18599 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18608 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18633 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18664 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18730 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18750 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18763 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18774 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18775 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18781 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18831 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18832 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18838 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18862 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18871 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18902 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18909 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18912 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18919 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18937 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18941 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18965 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18972 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18977 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18978 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19162 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19175 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19225 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19233 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19249 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19283 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19301 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19302 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19309 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19315 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19327 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19332 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19347 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19366 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19387 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19437 | 10 | — | 0290-3d-plot-1.js |
| labText | 19448 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19451 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19452 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19463 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19478 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19483 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19502 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19517 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19546 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19548 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19550 | 1 | — | 0290-3d-plot-1.js |
| digits | 19552 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19562 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19566 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19573 | 29 | — | 0290-3d-plot-1.js |
| digText | 19603 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19612 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19614 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19616 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19620 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19632 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19712 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19721 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19737 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19744 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19917 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19944 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19973 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19994 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20006 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20019 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20032 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20090 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20093 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20122 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20200 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20231 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20272 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20317 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20324 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20330 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20339 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20344 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20350 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20351 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20352 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20356 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20357 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20358 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20366 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20418 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20442 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20499 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20529 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20560 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20584 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20591 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20646 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20653 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20864 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20883 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20926 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20929 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20930 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20932 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20936 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20942 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21057 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21106 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21126 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21261 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21274 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21331 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21452 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21617 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21660 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21860 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21881 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21883 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21894 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21913 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21944 | 1 | — | 0310-3d-plot-3.js |
| pp | 21946 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21949 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21956 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21966 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21973 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22011 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22051 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22059 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22066 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22096 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22098 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22105 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22122 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22136 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22211 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22326 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22396 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22425 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22478 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22503 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22562 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22574 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22826 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22830 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23613 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23626 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23647 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23678 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23898 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23899 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23901 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23910 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23911 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23913 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23916 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23917 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23923 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23934 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23935 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23948 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23981 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23995 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24015 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24038 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24062 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24083 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24098 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24118 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24144 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24154 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24178 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24191 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24217 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24754 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24760 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24762 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24781 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24839 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24843 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24849 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24857 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24869 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25073 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25076 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25079 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25080 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25081 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25107 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25114 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25126 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25135 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25155 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25178 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25184 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25188 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25207 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25245 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25289 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25323 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25325 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25326 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25332 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25334 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25346 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25359 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25371 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25382 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25401 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25414 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25436 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25443 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25455 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25460 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25505 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25533 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25548 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25585 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25653 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25873 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25898 | 14 | — | 0380-user-definitions.js |
| noteNames | 25913 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25929 | 27 | — | 0380-user-definitions.js |
| renameDef | 25960 | 9 | — | 0380-user-definitions.js |
| defsNow | 25970 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25976 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25992 | 1 | — | 0380-user-definitions.js |
| openDefs | 25993 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26137 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26145 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26164 | 9 | — | 0390-exchange-rates.js |
| openRates | 26173 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26207 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26217 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26218 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26227 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26238 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26248 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26292 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26313 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26325 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26338 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26351 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26352 | 28 | — | 0400-history-search-selection.js |
| selKey | 26385 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26386 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26410 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26435 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26443 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26472 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26480 | 12 | — | 0400-history-search-selection.js |
| selMore | 26492 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26565 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26570 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26582 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26583 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26599 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26608 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26633 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26658 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26672 | 7 | — | 0410-memory-keys.js |
| showMemory | 26679 | 9 | — | 0410-memory-keys.js |
| memOp | 26694 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26711 | 3 | — | 0410-memory-keys.js |
| memAdd | 26714 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26769 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26774 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26791 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26801 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26807 | 5 | — | 0420-what-is-new.js |
| closeNews | 26814 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26815 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26866 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26889 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26890 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26893 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26904 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26906 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26935 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26945 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26950 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26959 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27009 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27011 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27027 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27036 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27045 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27063 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27085 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27103 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27112 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27129 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27132 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27138 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27147 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27157 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27168 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27192 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27213 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27214 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27228 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27234 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27240 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27255 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27359 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27366 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27394 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27400 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27409 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27416 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27423 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27425 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27431 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27436 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27441 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27442 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27443 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27452 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27457 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27468 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27475 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27499 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27502 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27519 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27550 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27557 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27560 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27563 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27567 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27578 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27597 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27816 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27834 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27836 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27844 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27847 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27856 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27863 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27870 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27898 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27899 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27903 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27915 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27929 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27991 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28024 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28112 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28125 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28158 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28222 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28224 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28262 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28271 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28274 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28274 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28276 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28278 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28281 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28285 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28285 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28287 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28288 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28289 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28291 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28293 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28306 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28310 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28311 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28315 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28374 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28384 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28394 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28492 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28566 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28615 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28689 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28729 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28735 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28793 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28800 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28802 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28822 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28823 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28824 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28826 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28829 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28830 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28876 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28891 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28895 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28901 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28907 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28953 | 1 | — | 0450-conversion.js |
| fuelFrom | 28954 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28957 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28976 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28978 | 5 | — | 0460-statistics-1.js |
| statNum | 28984 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28999 | 5 | — | 0460-statistics-1.js |
| statVal | 29008 | 4 | — | 0460-statistics-1.js |
| statPlain | 29020 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29031 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29043 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29055 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29068 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29075 | 4 | — | 0460-statistics-1.js |
| statMedian | 29085 | 1 | — | 0460-statistics-1.js |
| statSum | 29089 | 5 | — | 0460-statistics-1.js |
| statOne | 29095 | 17 | — | 0460-statistics-1.js |
| allSame | 29115 | 1 | — | 0460-statistics-1.js |
| statLine | 29118 | 17 | — | 0460-statistics-1.js |
| statR2 | 29137 | 10 | — | 0460-statistics-1.js |
| statModels | 29148 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29267 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29277 | 14 | — | 0460-statistics-1.js |
| slipKey | 29319 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29321 | 155 | — | 0460-statistics-1.js |
| importDecode | 29491 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29508 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29529 | 7 | — | 0460-statistics-1.js |
| importParse | 29537 | 33 | — | 0460-statistics-1.js |
| importFailText | 29570 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29581 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29596 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29671 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29695 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29701 | 2 | — | 0460-statistics-1.js |
| noteWord | 29705 | 1 | — | 0460-statistics-1.js |
| noteUses | 29707 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29721 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30392 | 9 | — | 0460-statistics-1.js |
| DISTS | 30402 | 7 | — | 0460-statistics-1.js |
| distCheck | 30411 | 7 | — | 0460-statistics-1.js |
| distPdf | 30419 | 14 | — | 0460-statistics-1.js |
| distMoments | 30454 | 7 | — | 0470-statistics-2.js |
| distRange | 30461 | 8 | — | 0470-statistics-2.js |
| distExpr | 30475 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30492 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30535 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30563 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30579 | 8 | — | 0470-statistics-2.js |
| tickNum | 30587 | 1 | — | 0470-statistics-2.js |
| binStep | 30591 | 10 | — | 0470-statistics-2.js |
| statPoly | 30602 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30623 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30625 | 1 | — | 0470-statistics-2.js |
| statsNow | 30631 | 1 | — | 0470-statistics-2.js |
| statsWith | 30638 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30650 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30673 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30687 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31425 | 5 | — | 0470-statistics-2.js |
| convertPane | 31432 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31439 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31851 | 1 | — | 0480-tools-1.js |
| toolMatches | 31852 | 6 | — | 0480-tools-1.js |
| toolTexts | 31863 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31876 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31885 | 4 | — | 0480-tools-1.js |
| toolMoment | 31894 | 1 | — | 0480-tools-1.js |
| toolCopy | 31895 | 1 | — | 0480-tools-1.js |
| toolKeep | 31896 | 1 | — | 0480-tools-1.js |
| toolMemo | 31898 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31899 | 1 | — | 0480-tools-1.js |
| itApi | 31900 | 8 | — | 0480-tools-1.js |
| loadCAD | 31909 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31915 | 4 | — | 0480-tools-1.js |
| cadApi | 31919 | 12 | — | 0480-tools-1.js |
| openCAD | 31931 | 4 | — | 0480-tools-1.js |
| pickCad | 31937 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31962 | 8 | — | 0480-tools-1.js |
| cadArrived | 31970 | 26 | — | 0480-tools-1.js |
| loadAR | 31997 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32000 | 4 | — | 0480-tools-1.js |
| arApi | 32006 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32013 | 3 | — | 0480-tools-1.js |
| loadTech | 32019 | 4 | — | 0480-tools-1.js |
| jsonOf | 32023 | 1 | — | 0480-tools-1.js |
| techApi | 32024 | 23 | — | 0480-tools-1.js |
| openTech | 32047 | 3 | — | 0480-tools-1.js |
| addToolLine | 32052 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32066 | 1 | — | 0480-tools-1.js |
| itKindOf | 32071 | 15 | — | 0480-tools-1.js |
| itWork | 32086 | 4 | — | 0480-tools-1.js |
| itPreview | 32091 | 8 | — | 0480-tools-1.js |
| itCommit | 32100 | 8 | — | 0480-tools-1.js |
| updateItBand | 32111 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32127 | 3 | — | 0480-tools-1.js |
| useTool | 32130 | 11 | — | 0480-tools-1.js |
| toolRow | 32141 | 5 | — | 0480-tools-1.js |
| openTools | 32146 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32212 | 2 | — | 0480-tools-1.js |
| PV | 32215 | 23 | — | 0480-tools-1.js |
| PHYS | 32240 | 144 | — | 0480-tools-1.js |
| sigDigits | 32385 | 8 | — | 0480-tools-1.js |
| sigRound | 32395 | 13 | — | 0480-tools-1.js |
| unitShow | 32409 | 1 | — | 0480-tools-1.js |
| supNum | 32410 | 1 | — | 0480-tools-1.js |
| unitDim | 32413 | 8 | — | 0480-tools-1.js |
| physValue | 32423 | 15 | — | 0480-tools-1.js |
| physParse | 32439 | 6 | — | 0480-tools-1.js |
| physSolve | 32446 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32487 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32688 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32689 | 1 | — | 0480-tools-1.js |
| prRng | 32692 | 5 | — | 0480-tools-1.js |
| prGcd | 32697 | 1 | — | 0480-tools-1.js |
| prQ | 32698 | 1 | — | 0480-tools-1.js |
| prQtext | 32699 | 1 | — | 0480-tools-1.js |
| prPoly | 32702 | 9 | — | 0480-tools-1.js |
| prMake | 32712 | 75 | — | 0480-tools-1.js |
| prSteps | 32788 | 1 | — | 0480-tools-1.js |
| prAsk | 32789 | 6 | — | 0480-tools-1.js |
| prAnswer | 32796 | 8 | — | 0480-tools-1.js |
| prParts | 32805 | 7 | — | 0480-tools-1.js |
| prJudge | 32813 | 23 | — | 0480-tools-1.js |
| prHint | 32837 | 11 | — | 0480-tools-1.js |
| prRedo | 32848 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32849 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32850 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32854 | 2 | — | 0480-tools-1.js |
| prIsIT | 32856 | 1 | — | 0480-tools-1.js |
| prSub | 32857 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32858 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32859 | 76 | — | 0480-tools-1.js |
| prAskIT | 32935 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32961 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32973 | 18 | — | 0480-tools-1.js |
| prHintIT | 32992 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33020 | 32 | — | 0480-tools-1.js |
| itGoName | 33168 | 6 | — | 0490-tools-2.js |
| itGo | 33174 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33179 | 23 | — | 0490-tools-2.js |
| openITIndex | 33202 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33216 | 13 | — | 0490-tools-2.js |
| prPrint | 33229 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33239 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33349 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33433 | 1 | — | 0490-tools-2.js |
| cardOf | 33442 | 1 | — | 0490-tools-2.js |
| levelName | 33443 | 1 | — | 0490-tools-2.js |
| openLearn | 33444 | 30 | — | 0490-tools-2.js |
| cardGraph | 33475 | 34 | — | 0490-tools-2.js |
| cardExample | 33513 | 18 | — | 0490-tools-2.js |
| cardSection | 33531 | 1 | — | 0490-tools-2.js |
| symLearned | 33548 | 1 | — | 0490-tools-2.js |
| symDictInto | 33549 | 26 | — | 0490-tools-2.js |
| symExample | 33579 | 7 | — | 0490-tools-2.js |
| symSlider | 33587 | 25 | — | 0490-tools-2.js |
| openSymCard | 33613 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33640 | 33 | — | 0490-tools-2.js |
| openCard | 33674 | 34 | — | 0490-tools-2.js |
| autoArgs | 33709 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33719 | 27 | — | 0490-tools-2.js |
| keyWhere | 33750 | 8 | — | 0490-tools-2.js |
| howShown | 33758 | 1 | — | 0490-tools-2.js |
| howGo | 33759 | 1 | — | 0490-tools-2.js |
| howRow | 33760 | 9 | — | 0490-tools-2.js |
| cardForLine | 33770 | 24 | — | 0490-tools-2.js |
| cardKeys | 33795 | 1 | — | 0490-tools-2.js |
| cardHow | 33800 | 7 | — | 0490-tools-2.js |
| lsE | 33808 | 1 | — | 0490-tools-2.js |
| lsS | 33809 | 1 | — | 0490-tools-2.js |
| ownText | 33811 | 1 | — | 0490-tools-2.js |
| lessonFill | 33822 | 10 | — | 0490-tools-2.js |
| prHow | 33834 | 1 | — | 0490-tools-2.js |
| unitSheet | 33837 | 10 | — | 0490-tools-2.js |
| newestLine | 33850 | 1 | — | 0490-tools-2.js |
| openToolId | 33851 | 1 | — | 0490-tools-2.js |
| open3dTry | 33852 | 7 | — | 0490-tools-2.js |
| needLine | 33859 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33860 | 36 | — | 0490-tools-2.js |
| openAppCard | 33896 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33915 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33920 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33928 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33940 | 8 | — | 0500-lists.js |
| openLists | 33948 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33958 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34025 | 2 | — | 0510-result-actions.js |
| copyActs | 34027 | 1 | — | 0510-result-actions.js |
| valueSheet | 34028 | 6 | — | 0510-result-actions.js |
| resultSheet | 34042 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34055 | 7 | — | 0510-result-actions.js |
| keepResult | 34069 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34242 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34447 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34487 | 1 | — | 0520-settings.js |
| updateChips | 34488 | 12 | — | 0520-settings.js |
| fitBar | 34506 | 8 | — | 0520-settings.js |
| fitEntry | 34524 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34540 | 10 | — | 0520-settings.js |
| precisionSheet | 34551 | 14 | — | 0520-settings.js |
| cycle | 34565 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34591 | 5 | — | 0530-about.js |
| shareApp | 34597 | 6 | — | 0530-about.js |
| sendFeedback | 34605 | 9 | — | 0530-about.js |
| openAbout | 34614 | 51 | — | 0530-about.js |
| loadLicenses | 34666 | 10 | — | 0530-about.js |
| openLicenses | 34676 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34706 | 1 | — | 0540-pro.js |
| proPrompt | 34712 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34749 | 5 | — | 0540-pro.js |
| openTerms | 34757 | 1 | — | 0540-pro.js |
| cautionLine | 34763 | 4 | — | 0540-pro.js |
| joinSentences | 34768 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34773 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34785 | 1 | — | 0540-pro.js |
| PRO_LINE | 34787 | 24 | — | 0540-pro.js |
| PRO_INFO | 34812 | 32 | — | 0540-pro.js |
| proFeatures | 34848 | 7 | — | 0540-pro.js |
| proIco | 34878 | 6 | — | 0540-pro.js |
| freeFeatures | 34885 | 6 | — | 0540-pro.js |
| openPro | 34891 | 7 | — | 0540-pro.js |
| proStrip | 34902 | 18 | — | 0540-pro.js |
| fillPro | 34920 | 78 | — | 0540-pro.js |
| buyPro | 34998 | 4 | — | 0540-pro.js |
| restorePro | 35002 | 5 | — | 0540-pro.js |
| proChanged | 35008 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35024 | 30 | — | 0550-export.js |
| plainNumber | 35059 | 4 | — | 0550-export.js |
| clearHistImport | 35071 | 4 | histImport | 0550-export.js |
| importHistory | 35075 | 6 | histImport | 0550-export.js |
| csvContext | 35096 | 6 | — | 0550-export.js |
| readContext | 35102 | 13 | — | 0550-export.js |
| mapSnapshot | 35115 | 1 | — | 0550-export.js |
| fitFormOk | 35120 | 1 | — | 0550-export.js |
| histArith | 35121 | 1 | — | 0550-export.js |
| histValueOk | 35122 | 1 | — | 0550-export.js |
| saysExact | 35125 | 1 | — | 0550-export.js |
| keptValueOk | 35126 | 1 | — | 0550-export.js |
| histDec | 35134 | 1 | — | 0550-export.js |
| histKindCell | 35142 | 1 | — | 0550-export.js |
| histValueCell | 35149 | 1 | — | 0550-export.js |
| histSolFits | 35152 | 9 | — | 0550-export.js |
| histValueFits | 35164 | 21 | — | 0550-export.js |
| histToolFromFile | 35189 | 15 | — | 0550-export.js |
| withZeros | 35206 | 1 | — | 0550-export.js |
| histKeyExpr | 35207 | 1 | — | 0550-export.js |
| histFromComma | 35209 | 7 | — | 0550-export.js |
| histFromFile | 35220 | 6 | — | 0550-export.js |
| histExprFromFile | 35229 | 4 | — | 0550-export.js |
| histMinute | 35235 | 1 | — | 0550-export.js |
| histFileSame | 35248 | 23 | — | 0550-export.js |
| histAnswerKey | 35274 | 6 | — | 0550-export.js |
| histSameLine | 35283 | 2 | — | 0550-export.js |
| renumberRead | 35289 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35304 | 6 | — | 0550-export.js |
| parseHistoryFile | 35311 | 91 | — | 0550-export.js |
| histCsvKey | 35427 | 1 | — | 0550-export.js |
| readHistoryFile | 35436 | 85 | histPinned | 0550-export.js |
| historyFileText | 35525 | 1 | — | 0550-export.js |
| exportHistory | 35528 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35559 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35564 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35572 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35582 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35588 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35597 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35615 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35645 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35668 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35675 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35710 | 7 | — | 0570-back-pause.js |
| resetKeys | 35721 | 5 | — | 0570-back-pause.js |
| resetSheet | 35726 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35751 | 12 | — | 0570-back-pause.js |
| undoReady | 35765 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35769 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35771 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35774 | 7 | — | 0570-back-pause.js |
| resetAll | 35781 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35811 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35820 | 23 | — | 0570-back-pause.js |
| defsOf | 35843 | 1 | — | 0570-back-pause.js |
| namesGone | 35845 | 10 | — | 0570-back-pause.js |
| putBackLater | 35858 | 7 | — | 0570-back-pause.js |
| lostSheet | 35867 | 10 | — | 0570-back-pause.js |
| resetUndo | 35877 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35938 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35947 | 4 | — | 0570-back-pause.js |
| plainObj | 35951 | 1 | — | 0570-back-pause.js |
| keptInner | 35953 | 1 | — | 0570-back-pause.js |
| nameOk | 35955 | 1 | — | 0570-back-pause.js |
| textOk | 35956 | 1 | — | 0570-back-pause.js |
| defVarOk | 35957 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35958 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35961 | 2 | — | 0570-back-pause.js |
| backupValue | 35964 | 57 | — | 0570-back-pause.js |
| backupCheck | 36024 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36073 | 4 | — | 0570-back-pause.js |
| utf8Size | 36098 | 10 | — | 0570-back-pause.js |
| megabytes | 36108 | 1 | — | 0570-back-pause.js |
| groupedInt | 36109 | 1 | — | 0570-back-pause.js |
| backupOver | 36111 | 35 | — | 0570-back-pause.js |
| backupData | 36147 | 24 | — | 0570-back-pause.js |
| backupExport | 36171 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36208 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36222 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36240 | 13 | — | 0570-back-pause.js |
| backupArrived | 36254 | 7 | — | 0570-back-pause.js |
| backupSheet | 36262 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36292 | 1 | — | 0570-back-pause.js |
| defineEach | 36294 | 12 | — | 0570-back-pause.js |
| backupApply | 36306 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36357 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36358 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36391 | 3 | — | 0580-boot.js |
| activeSkin | 36394 | 1 | — | 0580-boot.js |
| skinFace | 36396 | 6 | — | 0580-boot.js |
| openSettingAt | 36403 | 8 | — | 0580-boot.js |
| openThemes | 36412 | 5 | — | 0580-boot.js |
| closeSkinTip | 36422 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36423 | 21 | skinTip | 0580-boot.js |
| tellBars | 36447 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36457 | 7 | — | 0580-boot.js |
| addKeyHint | 36465 | 4 | — | 0580-boot.js |
| syncKeyHints | 36469 | 6 | — | 0580-boot.js |
| fitKeyHints | 36477 | 13 | — | 0580-boot.js |
| applyTheme | 36491 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36522 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36546 | 20 | — | 0580-boot.js |
| chooseLanguage | 36569 | 5 | — | 0580-boot.js |
| langAutoLabel | 36575 | 5 | — | 0580-boot.js |
| langAutoNote | 36580 | 1 | — | 0580-boot.js |
| setLanguage | 36581 | 25 | — | 0580-boot.js |
| boot | 36630 | 29 | — | 0580-boot.js |
| startupMark | 36664 | 8 | — | 0580-boot.js |
| startEngine | 36672 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
