# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,894、ページの関数の一番上の関数 1,642、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22943 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30831 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29862 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24330 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5141 | 265 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22687 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25766 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27728 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13574 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31583 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSettings | 34393 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16497 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24982 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21773 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32642 | 189 | tools | 0480-tools-1.js |
| openWhole | 8922 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19091 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20766 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19857 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16720 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21565 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11291 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29462 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| PHYS | 32384 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16240 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17283 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26119 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4617 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15992 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14272 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11459 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1761 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2751 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27962 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1627 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10652 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1768 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2256 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2492 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26289 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8051 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2716 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26417 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29735 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1765 | 48 | 2 | keepLine, releaseKept |
| histSel | 1743 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1770 | 7 | 2 | liveCell, liveCellOff |
| page | 2052 | 7 | 2 | setPage, settingsChanged |
| sugData | 12398 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1745 | 5 | 2 | memAdd, memOp |
| backupTip | 36521 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1743 | 4 | 2 | closeNews, showNews |
| fromBand | 1771 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5107 | 4 | 2 | commit, commitWork |
| ansLater | 556 | 3 | 2 | ansAgain, ansBack |
| committing | 5107 | 3 | 2 | commit, commitWork |
| skinTip | 36586 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1743 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1770 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1841 | 2 | 2 | autoFold, foldKeys |
| refitT | 802 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 883 | 1 | 2 | openSettings, saveSettings |
| livePending | 1769 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5107 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11836 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12398 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35230 | 1 | 2 | clearHistImport, importHistory |
| S | 851 | 81 | 1 | openSettings |
| NF | 922 | 44 | 1 | applyNumFmt |
| commaMode | 922 | 34 | 1 | applyNumFmt |
| engineReady | 3394 | 11 | 1 | startEngine |
| ansNos | 1644 | 9 | 1 | setAnsNos |
| PRO | 1193 | 6 | 1 | proChanged |
| keysFolded | 2300 | 6 | 1 | foldKeys |
| dualKeys | 2256 | 5 | 1 | applyDualKeys |
| histTouching | 1784 | 4 | 1 | histTouchEnd |
| rpnKeys | 2211 | 4 | 1 | buildKeypad |
| digitsSeen | 27166 | 4 | 1 | digitsMark |
| histReveal | 1774 | 3 | 1 | revealHistLine |
| pinch | 1901 | 3 | 1 | bindPinch |
| engineName | 34743 | 3 | 1 | startEngine |
| toastTimer | 346 | 2 | 1 | toast |
| ansFromPage | 566 | 2 | 1 | setAnsFromPage |
| liveRes | 1769 | 2 | 1 | showPreview |
| progEl | 2428 | 2 | 1 | progBand |
| previewTimer | 3394 | 2 | 1 | exprChanged |
| busyTimer | 5107 | 2 | 1 | commitWork |
| flashTimer | 5427 | 2 | 1 | flashRecorded |
| heldTimer | 377 | 1 | 1 | heldNote |
| fitScales | 802 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 336 | 1 | — | 0020-helpers.js |
| trf | 339 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| toast | 349 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 378 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 383 | 4 | — | 0020-helpers.js |
| copyText | 389 | 4 | — | 0020-helpers.js |
| openUrl | 393 | 4 | — | 0020-helpers.js |
| manualLang | 407 | 1 | — | 0020-helpers.js |
| manualUrl | 408 | 1 | — | 0020-helpers.js |
| manualPdf | 409 | 1 | — | 0020-helpers.js |
| loadManual | 410 | 11 | — | 0020-helpers.js |
| openManualWeb | 422 | 4 | — | 0020-helpers.js |
| openManual | 427 | 13 | — | 0020-helpers.js |
| renderManual | 440 | 32 | — | 0020-helpers.js |
| manualGo | 472 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 572 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 780 | 1 | — | 0040-settings.js |
| clampText | 781 | 1 | — | 0040-settings.js |
| textFactor | 782 | 1 | — | 0040-settings.js |
| textScale | 783 | 1 | — | 0040-settings.js |
| histScale | 784 | 1 | — | 0040-settings.js |
| wrapMode | 792 | 1 | — | 0040-settings.js |
| wrapChars | 793 | 1 | — | 0040-settings.js |
| applyWrap | 794 | 5 | — | 0040-settings.js |
| applyTextSize | 803 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 819 | 5 | refitT | 0040-settings.js |
| setTextFactor | 826 | 8 | — | 0040-settings.js |
| saveSettings | 884 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 904 | 4 | — | 0050-number-format.js |
| localeFormat | 911 | 11 | — | 0050-number-format.js |
| groupLike | 929 | 14 | — | 0050-number-format.js |
| applyNumFmt | 944 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 976 | 14 | — | 0050-number-format.js |
| isDigit | 990 | 1 | — | 0050-number-format.js |
| ungroupDots | 996 | 5 | — | 0050-number-format.js |
| unApart | 1004 | 1 | — | 0050-number-format.js |
| toInternal | 1005 | 12 | — | 0050-number-format.js |
| basedPoint | 1018 | 1 | — | 0050-number-format.js |
| toDisplay | 1021 | 1 | — | 0050-number-format.js |
| answerDisplay | 1023 | 1 | — | 0050-number-format.js |
| withSigns | 1024 | 7 | — | 0050-number-format.js |
| displayed | 1031 | 8 | — | 0050-number-format.js |
| mathSource | 1056 | 13 | — | 0050-number-format.js |
| commaMath | 1070 | 17 | — | 0050-number-format.js |
| decSign | 1088 | 1 | — | 0050-number-format.js |
| digitSpaces | 1100 | 23 | — | 0050-number-format.js |
| groupedRun | 1126 | 11 | — | 0050-number-format.js |
| barsProblem | 1140 | 5 | — | 0050-number-format.js |
| formatProblem | 1146 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1194 | 8 | — | 0060-pro.js |
| proOffered | 1202 | 1 | — | 0060-pro.js |
| hasPro | 1203 | 1 | — | 0060-pro.js |
| proGate | 1274 | 6 | — | 0060-pro.js |
| maxPrecision | 1280 | 1 | — | 0060-pro.js |
| try3dLeft | 1290 | 4 | — | 0060-pro.js |
| can3d | 1294 | 1 | — | 0060-pro.js |
| may3d | 1296 | 1 | — | 0060-pro.js |
| open3dOk | 1298 | 6 | — | 0060-pro.js |
| startTry3d | 1304 | 6 | — | 0060-pro.js |
| endTry3d | 1311 | 7 | — | 0060-pro.js |
| showTry3d | 1318 | 1 | — | 0060-pro.js |
| trycadLeft | 1323 | 1 | — | 0060-pro.js |
| trycadMark | 1327 | 1 | — | 0060-pro.js |
| trycadWasOn | 1328 | 1 | — | 0060-pro.js |
| cadOk | 1329 | 12 | — | 0060-pro.js |
| endTrycad | 1341 | 6 | — | 0060-pro.js |
| left3d | 1349 | 6 | — | 0060-pro.js |
| reviewApi | 1379 | 4 | — | 0060-pro.js |
| reviewRec | 1383 | 1 | — | 0060-pro.js |
| installTime | 1391 | 6 | — | 0060-pro.js |
| reviewWhy | 1398 | 22 | — | 0060-pro.js |
| reviewMoment | 1421 | 6 | — | 0060-pro.js |
| askReview | 1427 | 6 | — | 0060-pro.js |
| reviewNote | 1433 | 1 | — | 0060-pro.js |
| noteUse | 1439 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1444 | 9 | — | 0060-pro.js |
| reviewDone | 1454 | 7 | — | 0060-pro.js |
| decimalsOnly | 1468 | 1 | — | 0060-pro.js |
| optsFor | 1469 | 4 | — | 0060-pro.js |
| addNotes | 1476 | 4 | — | 0060-pro.js |
| exactBeside | 1483 | 4 | — | 0060-pro.js |
| plainerForms | 1487 | 17 | — | 0060-pro.js |
| engineOpts | 1504 | 7 | — | 0060-pro.js |
| timeLimit | 1534 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1552 | 14 | — | 0070-history.js |
| histLineCheck | 1592 | 16 | — | 0070-history.js |
| validAnsNo | 1608 | 1 | — | 0070-history.js |
| histNoOf | 1626 | 1 | — | 0070-history.js |
| numberLines | 1629 | 6 | histNo | 0070-history.js |
| ansSkip | 1643 | 1 | — | 0070-history.js |
| setAnsNos | 1652 | 4 | ansNos | 0070-history.js |
| ansOf | 1658 | 13 | — | 0070-history.js |
| ansFollowHistory | 1673 | 13 | — | 0070-history.js |
| ansNowIndex | 1687 | 6 | — | 0070-history.js |
| ansNowAt | 1694 | 6 | — | 0070-history.js |
| toAsk | 1715 | 1 | — | 0070-history.js |
| askUses | 1716 | 16 | — | 0070-history.js |
| saveHistoryNow | 1733 | 1 | — | 0070-history.js |
| trimHistory | 1736 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1795 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1801 | 1 | — | 0080-elements-1.js |
| histUser | 1802 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1803 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1829 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1844 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1855 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1877 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1883 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1902 | 1 | — | 0080-elements-1.js |
| pinchApply | 1905 | 9 | — | 0080-elements-1.js |
| freezeLong | 1918 | 9 | — | 0080-elements-1.js |
| thawLong | 1927 | 1 | — | 0080-elements-1.js |
| bindPinch | 1928 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2038 | 1 | — | 0080-elements-1.js |
| makeKey | 2077 | 44 | — | 0080-elements-1.js |
| bindPress | 2124 | 26 | — | 0080-elements-1.js |
| openVarPop | 2153 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2167 | 1 | — | 0080-elements-1.js |
| symPage | 2171 | 23 | — | 0080-elements-1.js |
| symFields | 2195 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2212 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2258 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2281 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2282 | 12 | — | 0080-elements-1.js |
| foldKeys | 2301 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2317 | 35 | — | 0080-elements-1.js |
| setPage | 2352 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2365 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2378 | 9 | — | 0080-elements-1.js |
| progOn | 2398 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2399 | 4 | — | 0080-elements-1.js |
| progType | 2404 | 7 | — | 0080-elements-1.js |
| progInt | 2412 | 5 | — | 0080-elements-1.js |
| progParts | 2417 | 11 | — | 0080-elements-1.js |
| progBand | 2429 | 10 | progEl | 0080-elements-1.js |
| progSave | 2439 | 1 | — | 0080-elements-1.js |
| rpnClean | 2455 | 10 | — | 0080-elements-1.js |
| rpnItem | 2466 | 8 | — | 0080-elements-1.js |
| rpnLine | 2475 | 1 | — | 0080-elements-1.js |
| rpnFill | 2477 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2484 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2491 | 1 | — | 0080-elements-1.js |
| rpnSave | 2493 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2494 | 1 | — | 0080-elements-1.js |
| rpnKey | 2498 | 7 | — | 0080-elements-1.js |
| rpnArg | 2508 | 14 | — | 0080-elements-1.js |
| rpnWork | 2525 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2535 | 1 | — | 0080-elements-1.js |
| rpnTake | 2536 | 15 | — | 0080-elements-1.js |
| rpnOp | 2551 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2576 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2587 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2598 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2604 | 7 | — | 0080-elements-1.js |
| rpnShown | 2615 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2628 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2659 | 6 | — | 0080-elements-1.js |
| progRefresh | 2666 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2671 | 37 | — | 0080-elements-1.js |
| offerUndo | 2717 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2722 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2740 | 8 | — | 0080-elements-1.js |
| tgt | 2752 | 1 | — | 0080-elements-1.js |
| targetChanged | 2753 | 1 | — | 0080-elements-1.js |
| boxSelected | 2755 | 1 | — | 0080-elements-1.js |
| insert | 2756 | 32 | — | 0080-elements-1.js |
| naturalKey | 2793 | 17 | — | 0080-elements-1.js |
| naturalMove | 2812 | 11 | — | 0080-elements-1.js |
| mlOn | 2830 | 1 | — | 0080-elements-1.js |
| mlSetup | 2841 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2870 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2872 | 1 | — | 0080-elements-1.js |
| mlFromField | 2875 | 12 | — | 0080-elements-1.js |
| mlChanged | 2888 | 12 | — | 0080-elements-1.js |
| mlWords | 2901 | 5 | — | 0080-elements-1.js |
| mlTeX | 2911 | 15 | — | 0080-elements-1.js |
| mlInsert | 2927 | 11 | — | 0080-elements-1.js |
| mlAction | 2939 | 9 | — | 0080-elements-1.js |
| action | 2948 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3038 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3156 | 14 | — | 0080-elements-1.js |
| autosize | 3170 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3192 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3199 | 15 | — | 0080-elements-1.js |
| revealX | 3214 | 15 | — | 0080-elements-1.js |
| focusExpr | 3229 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3247 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3287 | 1 | — | 0086-key-modes.js |
| kmParen | 3289 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3295 | 5 | — | 0086-key-modes.js |
| kmPlace | 3302 | 4 | — | 0086-key-modes.js |
| kmBuild | 3306 | 15 | — | 0086-key-modes.js |
| kmSet | 3321 | 4 | — | 0086-key-modes.js |
| kmSync | 3326 | 18 | — | 0086-key-modes.js |
| kmLeave | 3345 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3349 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3367 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3378 | 6 | — | 0090-elements-2.js |
| normalizeField | 3384 | 7 | — | 0090-elements-2.js |
| noteField | 3401 | 9 | — | 0090-elements-2.js |
| stepField | 3410 | 13 | — | 0090-elements-2.js |
| syncTyping | 3425 | 1 | — | 0090-elements-2.js |
| exprChanged | 3426 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3447 | 1 | — | 0090-elements-2.js |
| asRead | 3448 | 1 | — | 0090-elements-2.js |
| treeProblem | 3450 | 16 | — | 0090-elements-2.js |
| isOpen | 3467 | 1 | — | 0090-elements-2.js |
| updateMathView | 3471 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3501 | 8 | — | 0090-elements-2.js |
| mathMarks | 3512 | 9 | — | 0090-elements-2.js |
| naturalSource | 3524 | 8 | — | 0090-elements-2.js |
| revealAt | 3532 | 10 | — | 0090-elements-2.js |
| revealIn | 3543 | 5 | — | 0090-elements-2.js |
| inputNotes | 3580 | 74 | — | 0090-elements-2.js |
| withNotes | 3656 | 10 | — | 0090-elements-2.js |
| previewFor | 3668 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3693 | 9 | — | 0090-elements-2.js |
| previewRefs | 3705 | 9 | — | 0090-elements-2.js |
| runPreview | 3714 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3751 | 16 | — | 0090-elements-2.js |
| shownText | 3768 | 6 | — | 0090-elements-2.js |
| displayResult | 3774 | 6 | — | 0090-elements-2.js |
| copyResultText | 3782 | 5 | — | 0090-elements-2.js |
| latexOf | 3790 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3824 | 20 | — | 0090-elements-2.js |
| ungroupText | 3846 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3852 | 4 | — | 0090-elements-2.js |
| resultText | 3856 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3867 | 40 | — | 0090-elements-2.js |
| supText | 3920 | 1 | — | 0090-elements-2.js |
| topApprox | 3922 | 13 | — | 0090-elements-2.js |
| resultLines | 3936 | 7 | — | 0090-elements-2.js |
| hasUnits | 3944 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3950 | 7 | — | 0090-elements-2.js |
| numberNodes | 3960 | 41 | — | 0090-elements-2.js |
| plainInto | 4002 | 14 | — | 0090-elements-2.js |
| groupText | 4022 | 14 | — | 0090-elements-2.js |
| mathWords | 4040 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4104 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4135 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4172 | 7 | — | 0090-elements-2.js |
| showResult | 4179 | 20 | — | 0090-elements-2.js |
| showReply | 4199 | 1 | — | 0090-elements-2.js |
| fitLines | 4202 | 33 | — | 0090-elements-2.js |
| isMathWord | 4238 | 1 | — | 0090-elements-2.js |
| mathResult | 4241 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4381 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4382 | 6 | — | 0090-elements-2.js |
| localMessage | 4388 | 13 | — | 0090-elements-2.js |
| sayable | 4409 | 1 | — | 0090-elements-2.js |
| POLE | 4410 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4411 | 1 | — | 0090-elements-2.js |
| typedCall | 4413 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4417 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4428 | 1 | — | 0100-giac-1.js |
| casKind | 4432 | 4 | — | 0100-giac-1.js |
| lateReply | 4436 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4438 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4449 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4450 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4460 | 7 | — | 0100-giac-1.js |
| casHint | 4468 | 13 | — | 0100-giac-1.js |
| casLoad | 4484 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4488 | 9 | — | 0100-giac-1.js |
| casFailText | 4499 | 1 | — | 0100-giac-1.js |
| casPlain | 4506 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4507 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4512 | 6 | — | 0100-giac-1.js |
| casChecks | 4521 | 1 | — | 0100-giac-1.js |
| casSame | 4522 | 1 | — | 0100-giac-1.js |
| casClose | 4522 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4523 | 1 | — | 0100-giac-1.js |
| casCheck | 4523 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4530 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4560 | 21 | — | 0100-giac-1.js |
| casAngled | 4586 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4592 | 12 | — | 0100-giac-1.js |
| casSigned | 4607 | 9 | — | 0100-giac-1.js |
| casTry | 4617 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4763 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4786 | 64 | — | 0100-giac-1.js |
| whyNone | 4851 | 6 | — | 0100-giac-1.js |
| topArgs | 4858 | 10 | — | 0100-giac-1.js |
| orderNote | 4870 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4873 | 1 | — | 0100-giac-1.js |
| engineForm | 4874 | 1 | — | 0100-giac-1.js |
| exactAgain | 4885 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4896 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4934 | 15 | — | 0100-giac-1.js |
| quantityName | 4949 | 1 | — | 0100-giac-1.js |
| dimText | 4951 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4963 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4968 | 25 | — | 0100-giac-1.js |
| showPreview | 5001 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5013 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5014 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5015 | 36 | — | 0100-giac-1.js |
| inchHint | 5054 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5065 | 1 | — | 0100-giac-1.js |
| symbolNote | 5068 | 20 | — | 0100-giac-1.js |
| inchNote | 5088 | 11 | — | 0100-giac-1.js |
| cutMessage | 5100 | 6 | — | 0100-giac-1.js |
| commit | 5122 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5138 | 3 | — | 0100-giac-1.js |
| commitWork | 5141 | 265 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5421 | 1 | — | 0100-giac-1.js |
| keptStale | 5422 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5424 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5428 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5435 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5481 | 19 | — | 0100-giac-1.js |
| releaseKept | 5502 | 31 | kept | 0100-giac-1.js |
| keptCut | 5539 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5590 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5615 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5625 | 16 | — | 0100-giac-1.js |
| definitionMade | 5641 | 24 | — | 0100-giac-1.js |
| setInput | 5665 | 11 | — | 0100-giac-1.js |
| hasAns | 5682 | 1 | — | 0110-giac-2.js |
| ansResolved | 5683 | 14 | — | 0110-giac-2.js |
| ansAgain | 5702 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5726 | 7 | — | 0110-giac-2.js |
| announce | 5758 | 7 | — | 0110-giac-2.js |
| formBoxes | 5791 | 1 | — | 0110-giac-2.js |
| cfRow | 5793 | 1 | — | 0110-giac-2.js |
| cfCol | 5794 | 1 | — | 0110-giac-2.js |
| cfOp | 5795 | 1 | — | 0110-giac-2.js |
| cfBig | 5796 | 1 | — | 0110-giac-2.js |
| cfT | 5797 | 1 | — | 0110-giac-2.js |
| cfLbl | 5798 | 1 | — | 0110-giac-2.js |
| textWidth | 5898 | 1 | — | 0110-giac-2.js |
| cfTeX | 5900 | 1 | — | 0110-giac-2.js |
| renderTeX | 5901 | 4 | — | 0110-giac-2.js |
| scanBox | 5909 | 11 | — | 0110-giac-2.js |
| boxText | 5921 | 5 | — | 0110-giac-2.js |
| isName | 5926 | 1 | — | 0110-giac-2.js |
| asUnknown | 5929 | 5 | — | 0110-giac-2.js |
| formUnknown | 5937 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5939 | 9 | — | 0110-giac-2.js |
| formVar | 5949 | 5 | — | 0110-giac-2.js |
| formValue | 5954 | 10 | — | 0110-giac-2.js |
| eqNames | 5965 | 4 | — | 0110-giac-2.js |
| countEq | 5969 | 1 | — | 0110-giac-2.js |
| formProblems | 5971 | 36 | — | 0110-giac-2.js |
| formMissing | 6008 | 9 | — | 0110-giac-2.js |
| openForm | 6018 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6141 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6203 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6227 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6277 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6281 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6316 | 7 | — | 0110-giac-2.js |
| showCellPos | 6323 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6328 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6356 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6366 | 1 | — | 0110-giac-2.js |
| buildEquations | 6367 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6401 | 2 | — | 0110-giac-2.js |
| removeEquation | 6403 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6414 | 6 | — | 0110-giac-2.js |
| eqSide | 6421 | 5 | — | 0110-giac-2.js |
| solveExpr | 6426 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6440 | 4 | — | 0110-giac-2.js |
| closeForm | 6444 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6456 | 4 | — | 0110-giac-2.js |
| focusBox | 6463 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6472 | 11 | — | 0110-giac-2.js |
| formEnter | 6486 | 17 | — | 0110-giac-2.js |
| formChanged | 6503 | 68 | — | 0110-giac-2.js |
| revealResult | 6575 | 14 | — | 0110-giac-2.js |
| formInsert | 6590 | 17 | — | 0110-giac-2.js |
| formCalculate | 6607 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6640 | 8 | — | 0110-giac-2.js |
| formRestore | 6648 | 8 | — | 0110-giac-2.js |
| formRemember | 6657 | 19 | — | 0110-giac-2.js |
| keepDraft | 6679 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6684 | 5 | — | 0110-giac-2.js |
| formStep | 6690 | 14 | — | 0110-giac-2.js |
| formClear | 6704 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6715 | 23 | — | 0110-giac-2.js |
| matrixCells | 6739 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6749 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6762 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6779 | 11 | — | 0110-giac-2.js |
| pasteValue | 6792 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6800 | 10 | — | 0110-giac-2.js |
| pastedValues | 6811 | 12 | — | 0110-giac-2.js |
| pasteText | 6825 | 6 | — | 0110-giac-2.js |
| clipApi | 6834 | 1 | — | 0110-giac-2.js |
| clipShow | 6837 | 4 | — | 0110-giac-2.js |
| clipLook | 6841 | 8 | — | 0110-giac-2.js |
| clipPaste | 6849 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6862 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6929 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6938 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6967 | 27 | — | 0110-giac-2.js |
| parseBlock | 6994 | 17 | — | 0110-giac-2.js |
| formPaste | 7011 | 42 | — | 0110-giac-2.js |
| splitTop | 7055 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7066 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7109 | 9 | — | 0110-giac-2.js |
| hasX | 7124 | 1 | — | 0110-giac-2.js |
| r6 | 7125 | 1 | — | 0110-giac-2.js |
| eqVars | 7126 | 4 | — | 0110-giac-2.js |
| formGraphable | 7130 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7150 | 12 | — | 0110-giac-2.js |
| around | 7162 | 1 | — | 0110-giac-2.js |
| pairText | 7163 | 1 | — | 0110-giac-2.js |
| formGraph | 7164 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7248 | 11 | — | 0120-giac-3.js |
| plotSystem | 7260 | 15 | — | 0120-giac-3.js |
| matrixRows | 7286 | 15 | — | 0120-giac-3.js |
| graphRoute | 7301 | 39 | — | 0120-giac-3.js |
| graphOf | 7340 | 23 | — | 0120-giac-3.js |
| graphLabel | 7364 | 2 | — | 0120-giac-3.js |
| plottable | 7371 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7380 | 1 | — | 0120-giac-3.js |
| beforeClose | 7382 | 4 | — | 0120-giac-3.js |
| selectBox | 7388 | 17 | — | 0120-giac-3.js |
| firstPart | 7407 | 1 | — | 0120-giac-3.js |
| referenceParts | 7421 | 1 | — | 0120-giac-3.js |
| referenceText | 7422 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7423 | 1 | — | 0120-giac-3.js |
| lineRefs | 7425 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7426 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7453 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7460 | 20 | — | 0120-giac-3.js |
| putAns | 7483 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7494 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7496 | 1 | — | 0120-giac-3.js |
| hasConstant | 7527 | 4 | — | 0120-giac-3.js |
| rowValue | 7532 | 9 | — | 0120-giac-3.js |
| insertText | 7544 | 1 | — | 0120-giac-3.js |
| wrapValue | 7545 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7548 | 7 | — | 0120-giac-3.js |
| roundHowText | 7556 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7562 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7568 | 1 | — | 0120-giac-3.js |
| sureZeros | 7573 | 5 | — | 0120-giac-3.js |
| farFrom | 7579 | 8 | — | 0120-giac-3.js |
| halfUlp | 7588 | 1 | — | 0120-giac-3.js |
| keptValue | 7596 | 8 | — | 0120-giac-3.js |
| applyUnc | 7606 | 1 | — | 0120-giac-3.js |
| settlePM | 7611 | 1 | — | 0120-giac-3.js |
| settleUnc | 7616 | 22 | — | 0120-giac-3.js |
| pmRight | 7655 | 1 | — | 0120-giac-3.js |
| lossKind | 7656 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7671 | 1 | — | 0120-giac-3.js |
| lossFound | 7675 | 18 | — | 0120-giac-3.js |
| settleLoss | 7695 | 35 | — | 0120-giac-3.js |
| lossPreview | 7732 | 6 | — | 0120-giac-3.js |
| decParts | 7740 | 1 | — | 0120-giac-3.js |
| sigDigits | 7742 | 1 | — | 0120-giac-3.js |
| roundSig | 7744 | 1 | — | 0120-giac-3.js |
| decAgree | 7746 | 1 | — | 0120-giac-3.js |
| curPrecision | 7748 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7752 | 1 | — | 0120-giac-3.js |
| ansBack | 7768 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7786 | 1 | — | 0120-giac-3.js |
| bigGet | 7792 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7795 | 1 | — | 0120-giac-3.js |
| bigTried | 7796 | 1 | — | 0120-giac-3.js |
| hpGet | 7797 | 1 | — | 0120-giac-3.js |
| selUnc | 7801 | 5 | — | 0120-giac-3.js |
| lineUsable | 7807 | 1 | — | 0120-giac-3.js |
| refApprox | 7809 | 6 | — | 0120-giac-3.js |
| refineRefs | 7819 | 36 | — | 0120-giac-3.js |
| askExact | 7861 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7869 | 10 | — | 0120-giac-3.js |
| knowSure | 7881 | 26 | — | 0120-giac-3.js |
| sureRefs | 7908 | 1 | — | 0120-giac-3.js |
| lineAgain | 7914 | 1 | — | 0120-giac-3.js |
| ungrouped | 7915 | 1 | — | 0120-giac-3.js |
| bigExact | 7916 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7957 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7969 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7975 | 4 | — | 0120-giac-3.js |
| insertResult | 7980 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8018 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8027 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8029 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8035 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8036 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8044 | 1 | — | 0120-giac-3.js |
| renderHistory | 8052 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8091 | 4 | — | 0120-giac-3.js |
| drawOlder | 8095 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8110 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8114 | 12 | — | 0120-giac-3.js |
| historyItem | 8127 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8190 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8216 | 16 | — | 0120-giac-3.js |
| oneItems | 8238 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8239 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8240 | 11 | — | 0120-giac-3.js |
| oneLines | 8251 | 14 | — | 0120-giac-3.js |
| edgeFade | 8267 | 6 | — | 0120-giac-3.js |
| fadeSel | 8277 | 1 | — | 0120-giac-3.js |
| fadesIn | 8278 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8291 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8300 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8326 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8377 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8378 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8386 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8420 | 93 | — | 0120-giac-3.js |
| functionOfX | 8516 | 8 | — | 0120-giac-3.js |
| outerParens | 8525 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8544 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8603 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8613 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8623 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8636 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8640 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8652 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8654 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8667 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8670 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8690 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8696 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8697 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8704 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8734 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8735 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8739 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8757 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8875 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8922 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9108 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9170 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9202 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9223 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10337 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10351 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10354 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10360 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10361 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10378 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10382 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10383 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10395 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10405 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10467 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10507 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10636 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10678 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10685 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10686 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10698 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10699 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10700 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10701 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10707 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10733 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10741 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10807 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10849 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10858 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10867 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10876 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10886 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10900 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10916 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10921 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10933 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10934 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10936 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10939 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10945 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10958 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10959 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10961 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10968 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10986 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10997 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11002 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11016 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11032 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11046 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11047 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11096 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11098 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11141 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11159 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11167 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11188 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11189 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11202 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11218 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11252 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11266 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11273 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11274 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11286 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11291 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11451 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11460 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11478 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11487 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11508 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11514 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11535 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11541 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11551 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11566 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11598 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11603 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11642 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11671 | 17 | — | 0150-a-line-of-the.js |
| panel | 11690 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11735 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11808 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11816 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11837 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11842 | 14 | — | 0160-examples.js |
| runStarter | 11856 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11866 | 1 | — | 0160-examples.js |
| useExample | 12008 | 5 | — | 0160-examples.js |
| openExamples | 12013 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12047 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12087 | 7 | — | 0170-catalogs.js |
| catName | 12131 | 1 | — | 0170-catalogs.js |
| openCatalog | 12250 | 73 | — | 0170-catalogs.js |
| localName | 12328 | 6 | — | 0170-catalogs.js |
| catalogRow | 12334 | 35 | — | 0170-catalogs.js |
| functionTemplate | 12371 | 11 | — | 0170-catalogs.js |
| useItem | 12382 | 5 | — | 0170-catalogs.js |
| unitText | 12424 | 5 | — | 0170-catalogs.js |
| loadSugData | 12429 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12436 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12464 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12480 | 15 | — | 0170-catalogs.js |
| unitsIn | 12497 | 14 | — | 0170-catalogs.js |
| unitNote | 12511 | 1 | — | 0170-catalogs.js |
| conversionChips | 12546 | 13 | — | 0170-catalogs.js |
| nameChips | 12561 | 40 | — | 0170-catalogs.js |
| unitCategory | 12602 | 4 | — | 0170-catalogs.js |
| showSuggest | 12606 | 11 | — | 0170-catalogs.js |
| applySuggest | 12618 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12639 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12681 | 62 | — | 0170-catalogs.js |
| argContext | 12749 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12767 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12803 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12831 | 1 | — | 0180-plot.js |
| topParts | 12833 | 12 | — | 0180-plot.js |
| topEquals | 12846 | 9 | — | 0180-plot.js |
| polarText | 12856 | 1 | — | 0180-plot.js |
| lineItems | 12858 | 28 | — | 0180-plot.js |
| equal2dKey | 12890 | 1 | — | 0180-plot.js |
| equal2dFor | 12891 | 9 | — | 0180-plot.js |
| plotItems | 12900 | 7 | — | 0180-plot.js |
| itemDefines | 12910 | 1 | — | 0180-plot.js |
| boxKind | 12925 | 1 | — | 0180-plot.js |
| tRange | 12927 | 1 | — | 0180-plot.js |
| sampleCurve | 12929 | 27 | — | 0180-plot.js |
| marchCells | 12958 | 48 | — | 0180-plot.js |
| gridAxis | 13006 | 1 | — | 0180-plot.js |
| computeImplicit | 13008 | 50 | — | 0180-plot.js |
| implicitWindow | 13059 | 8 | — | 0180-plot.js |
| shownExpr | 13070 | 1 | — | 0180-plot.js |
| setItems | 13071 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13111 | 1 | — | 0190-sliders.js |
| sliderLetters | 13113 | 10 | — | 0190-sliders.js |
| withSliders | 13124 | 4 | — | 0190-sliders.js |
| sliderOf | 13131 | 9 | — | 0190-sliders.js |
| sliderSet | 13140 | 5 | — | 0190-sliders.js |
| sliderValues | 13145 | 5 | — | 0190-sliders.js |
| sliderShown | 13150 | 1 | — | 0190-sliders.js |
| sliderBox | 13153 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13281 | 22 | — | 0190-sliders.js |
| sliderGif | 13305 | 39 | — | 0190-sliders.js |
| frameWithBand | 13345 | 12 | — | 0190-sliders.js |
| closedCurve | 13359 | 6 | — | 0190-sliders.js |
| selfCrossings | 13371 | 35 | — | 0190-sliders.js |
| crossesItself | 13406 | 38 | — | 0190-sliders.js |
| overlapShare | 13447 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13483 | 1 | — | 0190-sliders.js |
| curveValue | 13484 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13500 | 23 | — | 0190-sliders.js |
| computeCurves | 13523 | 12 | — | 0190-sliders.js |
| curvesBox | 13536 | 8 | — | 0190-sliders.js |
| drawCurves | 13544 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13564 | 10 | — | 0190-sliders.js |
| openPlot | 13574 | 207 | — | 0190-sliders.js |
| openPlotWith | 13789 | 30 | — | 0190-sliders.js |
| askEngine | 13824 | 4 | — | 0190-sliders.js |
| askNumber | 13833 | 4 | — | 0190-sliders.js |
| askText | 13839 | 1 | — | 0190-sliders.js |
| withoutC | 13843 | 8 | — | 0190-sliders.js |
| applyPending | 13852 | 45 | — | 0190-sliders.js |
| compute | 13897 | 98 | — | 0190-sliders.js |
| autoView | 13995 | 50 | — | 0190-sliders.js |
| ctlRoom | 14046 | 4 | — | 0190-sliders.js |
| withoutRoom | 14051 | 5 | — | 0190-sliders.js |
| gifRoom | 14057 | 5 | — | 0190-sliders.js |
| niceStep | 14062 | 6 | — | 0190-sliders.js |
| fmt | 14069 | 7 | — | 0190-sliders.js |
| gridValues | 14078 | 8 | — | 0190-sliders.js |
| viewOk | 14087 | 4 | — | 0190-sliders.js |
| draw | 14091 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14202 | 27 | — | 0190-sliders.js |
| shortValue | 14231 | 10 | — | 0190-sliders.js |
| zoom | 14241 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14272 | 134 | — | 0190-sliders.js |
| showPoint | 14406 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14432 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14480 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14481 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14486 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14502 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14506 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14507 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14522 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14551 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14561 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14582 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14634 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14638 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14639 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14641 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14645 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14656 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14667 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14677 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14703 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14719 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14740 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14747 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14754 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14773 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14791 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14793 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14806 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14833 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14835 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14840 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14853 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14861 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14863 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14883 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14906 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14912 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14919 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14938 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14969 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14981 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14994 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14996 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15001 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15007 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15008 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15010 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15011 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15018 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15029 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15057 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15125 | 62 | — | 0230-area.js |
| syncAreaBox | 15188 | 8 | — | 0230-area.js |
| setAreaOpen | 15198 | 11 | — | 0230-area.js |
| revToggled | 15211 | 11 | — | 0230-area.js |
| revFailed | 15230 | 6 | — | 0230-area.js |
| revLit | 15236 | 1 | — | 0230-area.js |
| revTo3d | 15237 | 25 | — | 0230-area.js |
| revHint | 15264 | 13 | — | 0230-area.js |
| revReady | 15279 | 7 | — | 0230-area.js |
| buildShapes | 15290 | 27 | — | 0230-area.js |
| buildShapes2d | 15317 | 1 | — | 0230-area.js |
| drawShape2d | 15320 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15332 | 23 | — | 0230-area.js |
| areaG | 15355 | 1 | — | 0230-area.js |
| areaTyped | 15359 | 1 | — | 0230-area.js |
| areaPairChanged | 15360 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15432 | 16 | — | 0230-area.js |
| findCrossings | 15452 | 35 | — | 0230-area.js |
| crossingsOver | 15490 | 12 | — | 0230-area.js |
| niceNumber | 15504 | 14 | — | 0230-area.js |
| short | 15518 | 1 | — | 0230-area.js |
| splitRoots | 15520 | 8 | — | 0230-area.js |
| computeArea | 15531 | 11 | — | 0230-area.js |
| areaNotDrawn | 15543 | 10 | — | 0230-area.js |
| areaKey | 15554 | 4 | — | 0230-area.js |
| showAreaMode | 15558 | 7 | — | 0230-area.js |
| setAreaMode | 15565 | 11 | — | 0230-area.js |
| revealArea | 15577 | 9 | — | 0230-area.js |
| computeAreaOnly | 15587 | 75 | — | 0230-area.js |
| seriesY | 15664 | 11 | — | 0230-area.js |
| drawArea | 15675 | 88 | — | 0230-area.js |
| fmtK | 15764 | 5 | — | 0230-area.js |
| revState | 15770 | 4 | — | 0230-area.js |
| revUndoable | 15774 | 12 | — | 0230-area.js |
| revRestore | 15786 | 7 | — | 0230-area.js |
| revOpen | 15794 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15813 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15814 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15816 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15821 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15833 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15836 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15851 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15885 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15892 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15900 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15921 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15931 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15935 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15990 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15992 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16130 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16157 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16240 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16386 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16418 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16431 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16447 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16448 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16450 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16462 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16475 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16482 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16486 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16497 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16703 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16720 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16885 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16903 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16906 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16930 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16950 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16957 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16982 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16995 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17061 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17174 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17209 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17222 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17252 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17274 | 1 | — | 0260-volume.js |
| shapeTo3d | 17276 | 7 | — | 0260-volume.js |
| buildVolume3d | 17283 | 143 | — | 0260-volume.js |
| volumeAuto | 17428 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17440 | 6 | — | 0260-volume.js |
| drawSphere | 17448 | 26 | — | 0260-volume.js |
| clearVolume | 17475 | 8 | — | 0260-volume.js |
| setVolumeShade | 17485 | 15 | — | 0260-volume.js |
| solidNow | 17508 | 7 | — | 0260-volume.js |
| showSolidValues | 17515 | 17 | — | 0260-volume.js |
| solidRefresh | 17533 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17538 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17545 | 30 | — | 0260-volume.js |
| volumeSetup | 17576 | 10 | — | 0260-volume.js |
| realRegion | 17596 | 10 | — | 0260-volume.js |
| findRealRegion | 17606 | 58 | — | 0260-volume.js |
| signChanges | 17665 | 9 | — | 0260-volume.js |
| polar | 17674 | 1 | — | 0260-volume.js |
| regionExpr | 17677 | 6 | — | 0260-volume.js |
| regionNumeric | 17685 | 10 | — | 0260-volume.js |
| regionDigits | 17696 | 1 | — | 0260-volume.js |
| regionExact | 17702 | 1 | — | 0260-volume.js |
| regionIntegral | 17705 | 9 | — | 0260-volume.js |
| aboutValue | 17715 | 1 | — | 0260-volume.js |
| computeVolume | 17718 | 32 | — | 0260-volume.js |
| encOffer | 17753 | 9 | — | 0260-volume.js |
| computeSurface | 17764 | 64 | — | 0260-volume.js |
| encD | 17851 | 1 | — | 0260-volume.js |
| encGrid | 17853 | 5 | — | 0260-volume.js |
| encParts | 17859 | 22 | — | 0260-volume.js |
| encEdge | 17883 | 14 | — | 0260-volume.js |
| nearSimples | 17898 | 12 | — | 0260-volume.js |
| nearSimple | 17910 | 1 | — | 0260-volume.js |
| shiftSq | 17912 | 1 | — | 0260-volume.js |
| encValues | 17914 | 1 | — | 0260-volume.js |
| encRound | 17916 | 39 | — | 0260-volume.js |
| encRect | 17957 | 33 | — | 0260-volume.js |
| encSum | 17992 | 28 | — | 0260-volume.js |
| encNumeric | 18022 | 6 | — | 0260-volume.js |
| encText | 18029 | 12 | — | 0260-volume.js |
| encExpr | 18043 | 13 | — | 0260-volume.js |
| encIntegral | 18058 | 20 | — | 0260-volume.js |
| encRegion | 18081 | 34 | — | 0260-volume.js |
| computeEnclosed | 18116 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18206 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18207 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18220 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18232 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18253 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18255 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18355 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18428 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18445 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18445 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18447 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18454 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18469 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18477 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18483 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18517 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18527 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18539 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18623 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18629 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18638 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18710 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18712 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18721 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18746 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18777 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18843 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18863 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18876 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18887 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18888 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18894 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18944 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18945 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18951 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18975 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18984 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19015 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19022 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19025 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19032 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19050 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19054 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19078 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19085 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19090 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19091 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19275 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19288 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19338 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19346 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19362 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19396 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19414 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19415 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19422 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19428 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19440 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19445 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19460 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19479 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19500 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19550 | 10 | — | 0290-3d-plot-1.js |
| labText | 19561 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19564 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19565 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19576 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19591 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19596 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19615 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19630 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19659 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19661 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19663 | 1 | — | 0290-3d-plot-1.js |
| digits | 19665 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19675 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19679 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19686 | 29 | — | 0290-3d-plot-1.js |
| digText | 19716 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19725 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19727 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19729 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19733 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19745 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19825 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19834 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19850 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19857 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20030 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20057 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20086 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20107 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20119 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20132 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20145 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20203 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20206 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20235 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20313 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20344 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20385 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20430 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20437 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20443 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20452 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20457 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20463 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20464 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20465 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20469 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20470 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20471 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20479 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20531 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20555 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20612 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20642 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20673 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20697 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20704 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20759 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20766 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20977 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20996 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21039 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21042 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21043 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21045 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21049 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21055 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21170 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21219 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21239 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21374 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21387 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21444 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21565 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21730 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21773 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21973 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21994 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21996 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22007 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22026 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22057 | 1 | — | 0310-3d-plot-3.js |
| pp | 22059 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22062 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22069 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22079 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22086 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22124 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22164 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22172 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22179 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22209 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22211 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22218 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22235 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22249 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22324 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22439 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22509 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22538 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22591 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22616 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22675 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22687 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22939 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22943 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23726 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23739 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23760 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23791 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24011 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24012 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24014 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24023 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24024 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24026 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24029 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24030 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24036 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24047 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24048 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24061 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24094 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24108 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24128 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24151 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24175 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24196 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24211 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24231 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24257 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24267 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24291 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24304 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24330 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24867 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24873 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24875 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24894 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24952 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24956 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24962 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24970 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24982 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25186 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25189 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25192 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25193 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25194 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25220 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25227 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25239 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25248 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25268 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25291 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25297 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25301 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25320 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25358 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25402 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25436 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25438 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25439 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25445 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25447 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25459 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25472 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25484 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25495 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25514 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25527 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25549 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25556 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25568 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25573 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25618 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25646 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25661 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25698 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25766 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25986 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26011 | 14 | — | 0380-user-definitions.js |
| noteNames | 26026 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26045 | 8 | — | 0380-user-definitions.js |
| noArgument | 26054 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26055 | 27 | — | 0380-user-definitions.js |
| renameDef | 26086 | 9 | — | 0380-user-definitions.js |
| defsNow | 26096 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26102 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26118 | 1 | — | 0380-user-definitions.js |
| openDefs | 26119 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26263 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26271 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26290 | 9 | — | 0390-exchange-rates.js |
| openRates | 26299 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26333 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26343 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26344 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26353 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26364 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26374 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26418 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26439 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26451 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26464 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26477 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26478 | 28 | — | 0400-history-search-selection.js |
| selKey | 26511 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26512 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26536 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26561 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26569 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26598 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26606 | 12 | — | 0400-history-search-selection.js |
| selMore | 26618 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26691 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26696 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26708 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26709 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26725 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26734 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26759 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26784 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26798 | 7 | — | 0410-memory-keys.js |
| showMemory | 26805 | 10 | — | 0410-memory-keys.js |
| memOp | 26821 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26838 | 3 | — | 0410-memory-keys.js |
| memAdd | 26841 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26900 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26905 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26922 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26932 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26938 | 5 | — | 0420-what-is-new.js |
| closeNews | 26945 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26946 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26997 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27020 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27021 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27024 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27035 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27037 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27066 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27076 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27081 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27090 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27140 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27142 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27158 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27167 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27176 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27194 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27216 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27234 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27243 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27260 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27263 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27269 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27278 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27288 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27299 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27323 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27344 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27345 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27359 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27365 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27371 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27386 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27490 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27497 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27525 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27531 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27540 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27547 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27554 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27556 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27562 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27567 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27572 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27573 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27574 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27583 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27588 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27599 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27606 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27630 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27633 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27650 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27681 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27688 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27691 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27694 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27698 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27709 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27728 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27947 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27965 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27967 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27975 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27978 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27987 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27994 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28001 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28029 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28030 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28034 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28046 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28060 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28122 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28155 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28243 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28256 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28289 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28353 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28355 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28393 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28400 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28402 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28403 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28405 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28405 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28407 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28409 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28412 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28416 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28416 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28418 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28419 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28420 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28422 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28424 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28437 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28441 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28442 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28446 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28505 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28515 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28525 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28623 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28697 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28746 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28820 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28860 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28866 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28924 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28931 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28933 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28953 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28954 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28955 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28957 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28960 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28961 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29007 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29022 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29026 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29032 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29038 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29084 | 1 | — | 0450-conversion.js |
| fuelFrom | 29085 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29088 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29107 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29109 | 5 | — | 0460-statistics-1.js |
| statNum | 29115 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29130 | 5 | — | 0460-statistics-1.js |
| statVal | 29139 | 4 | — | 0460-statistics-1.js |
| statPlain | 29151 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29162 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29174 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29186 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29199 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29206 | 4 | — | 0460-statistics-1.js |
| statMedian | 29216 | 1 | — | 0460-statistics-1.js |
| statSum | 29220 | 5 | — | 0460-statistics-1.js |
| statOne | 29226 | 17 | — | 0460-statistics-1.js |
| allSame | 29246 | 1 | — | 0460-statistics-1.js |
| statLine | 29249 | 17 | — | 0460-statistics-1.js |
| statR2 | 29268 | 10 | — | 0460-statistics-1.js |
| statModels | 29279 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29398 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29411 | 21 | — | 0460-statistics-1.js |
| slipKey | 29460 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29462 | 155 | — | 0460-statistics-1.js |
| importDecode | 29632 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29649 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29670 | 7 | — | 0460-statistics-1.js |
| importParse | 29678 | 33 | — | 0460-statistics-1.js |
| importFailText | 29711 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29722 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29737 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29812 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29836 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29842 | 2 | — | 0460-statistics-1.js |
| noteWord | 29846 | 1 | — | 0460-statistics-1.js |
| noteUses | 29848 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29862 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30536 | 9 | — | 0460-statistics-1.js |
| DISTS | 30546 | 7 | — | 0460-statistics-1.js |
| distCheck | 30555 | 7 | — | 0460-statistics-1.js |
| distPdf | 30563 | 14 | — | 0460-statistics-1.js |
| distMoments | 30598 | 7 | — | 0470-statistics-2.js |
| distRange | 30605 | 8 | — | 0470-statistics-2.js |
| distExpr | 30619 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30636 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30679 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30707 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30723 | 8 | — | 0470-statistics-2.js |
| tickNum | 30731 | 1 | — | 0470-statistics-2.js |
| binStep | 30735 | 10 | — | 0470-statistics-2.js |
| statPoly | 30746 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30767 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30769 | 1 | — | 0470-statistics-2.js |
| statsNow | 30775 | 1 | — | 0470-statistics-2.js |
| statsWith | 30782 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30794 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30817 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30831 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31569 | 5 | — | 0470-statistics-2.js |
| convertPane | 31576 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31583 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31995 | 1 | — | 0480-tools-1.js |
| toolMatches | 31996 | 6 | — | 0480-tools-1.js |
| toolTexts | 32007 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32020 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32029 | 4 | — | 0480-tools-1.js |
| toolMoment | 32038 | 1 | — | 0480-tools-1.js |
| toolCopy | 32039 | 1 | — | 0480-tools-1.js |
| toolKeep | 32040 | 1 | — | 0480-tools-1.js |
| toolMemo | 32042 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32043 | 1 | — | 0480-tools-1.js |
| itApi | 32044 | 8 | — | 0480-tools-1.js |
| loadCAD | 32053 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32059 | 4 | — | 0480-tools-1.js |
| cadApi | 32063 | 12 | — | 0480-tools-1.js |
| openCAD | 32075 | 4 | — | 0480-tools-1.js |
| pickCad | 32081 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32106 | 8 | — | 0480-tools-1.js |
| cadArrived | 32114 | 26 | — | 0480-tools-1.js |
| loadAR | 32141 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32144 | 4 | — | 0480-tools-1.js |
| arApi | 32150 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32157 | 3 | — | 0480-tools-1.js |
| loadTech | 32163 | 4 | — | 0480-tools-1.js |
| jsonOf | 32167 | 1 | — | 0480-tools-1.js |
| techApi | 32168 | 23 | — | 0480-tools-1.js |
| openTech | 32191 | 3 | — | 0480-tools-1.js |
| addToolLine | 32196 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32210 | 1 | — | 0480-tools-1.js |
| itKindOf | 32215 | 15 | — | 0480-tools-1.js |
| itWork | 32230 | 4 | — | 0480-tools-1.js |
| itPreview | 32235 | 8 | — | 0480-tools-1.js |
| itCommit | 32244 | 8 | — | 0480-tools-1.js |
| updateItBand | 32255 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32271 | 3 | — | 0480-tools-1.js |
| useTool | 32274 | 11 | — | 0480-tools-1.js |
| toolRow | 32285 | 5 | — | 0480-tools-1.js |
| openTools | 32290 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32356 | 2 | — | 0480-tools-1.js |
| PV | 32359 | 23 | — | 0480-tools-1.js |
| PHYS | 32384 | 144 | — | 0480-tools-1.js |
| sigDigits | 32529 | 8 | — | 0480-tools-1.js |
| sigRound | 32539 | 13 | — | 0480-tools-1.js |
| unitShow | 32553 | 1 | — | 0480-tools-1.js |
| supNum | 32554 | 1 | — | 0480-tools-1.js |
| unitDim | 32557 | 8 | — | 0480-tools-1.js |
| ownPut | 32567 | 7 | — | 0480-tools-1.js |
| closedExpr | 32577 | 1 | — | 0480-tools-1.js |
| physValue | 32578 | 15 | — | 0480-tools-1.js |
| physParse | 32594 | 6 | — | 0480-tools-1.js |
| physSolve | 32601 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32642 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32839 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32840 | 1 | — | 0480-tools-1.js |
| prRng | 32843 | 5 | — | 0480-tools-1.js |
| prGcd | 32848 | 1 | — | 0480-tools-1.js |
| prQ | 32849 | 1 | — | 0480-tools-1.js |
| prQtext | 32850 | 1 | — | 0480-tools-1.js |
| prPoly | 32853 | 9 | — | 0480-tools-1.js |
| prMake | 32863 | 75 | — | 0480-tools-1.js |
| prSteps | 32939 | 1 | — | 0480-tools-1.js |
| prAsk | 32940 | 6 | — | 0480-tools-1.js |
| prAnswer | 32947 | 8 | — | 0480-tools-1.js |
| prParts | 32956 | 7 | — | 0480-tools-1.js |
| prJudge | 32964 | 23 | — | 0480-tools-1.js |
| prHint | 32988 | 11 | — | 0480-tools-1.js |
| prRedo | 32999 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33000 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33001 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33005 | 2 | — | 0480-tools-1.js |
| prIsIT | 33007 | 1 | — | 0480-tools-1.js |
| prSub | 33008 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33009 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33010 | 76 | — | 0480-tools-1.js |
| prAskIT | 33086 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33112 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33124 | 18 | — | 0480-tools-1.js |
| prHintIT | 33143 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33171 | 32 | — | 0480-tools-1.js |
| itGoName | 33319 | 6 | — | 0490-tools-2.js |
| itGo | 33325 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33330 | 23 | — | 0490-tools-2.js |
| openITIndex | 33353 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33367 | 13 | — | 0490-tools-2.js |
| prPrint | 33380 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33390 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33500 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33584 | 1 | — | 0490-tools-2.js |
| cardOf | 33593 | 1 | — | 0490-tools-2.js |
| levelName | 33594 | 1 | — | 0490-tools-2.js |
| openLearn | 33595 | 30 | — | 0490-tools-2.js |
| cardGraph | 33626 | 34 | — | 0490-tools-2.js |
| cardExample | 33664 | 18 | — | 0490-tools-2.js |
| cardSection | 33682 | 1 | — | 0490-tools-2.js |
| symLearned | 33699 | 1 | — | 0490-tools-2.js |
| symDictInto | 33700 | 26 | — | 0490-tools-2.js |
| symExample | 33730 | 7 | — | 0490-tools-2.js |
| symSlider | 33738 | 25 | — | 0490-tools-2.js |
| openSymCard | 33764 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33791 | 33 | — | 0490-tools-2.js |
| openCard | 33825 | 34 | — | 0490-tools-2.js |
| autoArgs | 33860 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33870 | 27 | — | 0490-tools-2.js |
| keyWhere | 33901 | 8 | — | 0490-tools-2.js |
| howShown | 33909 | 1 | — | 0490-tools-2.js |
| howGo | 33910 | 1 | — | 0490-tools-2.js |
| howRow | 33911 | 9 | — | 0490-tools-2.js |
| cardForLine | 33921 | 24 | — | 0490-tools-2.js |
| cardKeys | 33946 | 1 | — | 0490-tools-2.js |
| cardHow | 33951 | 7 | — | 0490-tools-2.js |
| lsE | 33959 | 1 | — | 0490-tools-2.js |
| lsS | 33960 | 1 | — | 0490-tools-2.js |
| ownText | 33962 | 1 | — | 0490-tools-2.js |
| lessonFill | 33973 | 10 | — | 0490-tools-2.js |
| prHow | 33985 | 1 | — | 0490-tools-2.js |
| unitSheet | 33988 | 10 | — | 0490-tools-2.js |
| newestLine | 34001 | 1 | — | 0490-tools-2.js |
| openToolId | 34002 | 1 | — | 0490-tools-2.js |
| open3dTry | 34003 | 7 | — | 0490-tools-2.js |
| needLine | 34010 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34011 | 36 | — | 0490-tools-2.js |
| openAppCard | 34047 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34066 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34071 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34079 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34091 | 8 | — | 0500-lists.js |
| openLists | 34099 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34109 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34176 | 2 | — | 0510-result-actions.js |
| copyActs | 34178 | 1 | — | 0510-result-actions.js |
| valueSheet | 34179 | 6 | — | 0510-result-actions.js |
| resultSheet | 34193 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34206 | 7 | — | 0510-result-actions.js |
| keepResult | 34220 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34393 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34598 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34638 | 1 | — | 0520-settings.js |
| updateChips | 34639 | 12 | — | 0520-settings.js |
| fitBar | 34657 | 8 | — | 0520-settings.js |
| fitEntry | 34679 | 12 | — | 0520-settings.js |
| fieldInSight | 34692 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34702 | 10 | — | 0520-settings.js |
| precisionSheet | 34713 | 14 | — | 0520-settings.js |
| cycle | 34727 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34753 | 5 | — | 0530-about.js |
| shareApp | 34759 | 6 | — | 0530-about.js |
| sendFeedback | 34767 | 9 | — | 0530-about.js |
| openAbout | 34776 | 51 | — | 0530-about.js |
| loadLicenses | 34828 | 10 | — | 0530-about.js |
| openLicenses | 34838 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34868 | 1 | — | 0540-pro.js |
| proPrompt | 34874 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34911 | 5 | — | 0540-pro.js |
| openTerms | 34919 | 1 | — | 0540-pro.js |
| cautionLine | 34925 | 4 | — | 0540-pro.js |
| joinSentences | 34930 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34935 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34947 | 1 | — | 0540-pro.js |
| PRO_LINE | 34949 | 24 | — | 0540-pro.js |
| PRO_INFO | 34974 | 32 | — | 0540-pro.js |
| proFeatures | 35010 | 7 | — | 0540-pro.js |
| proIco | 35040 | 6 | — | 0540-pro.js |
| freeFeatures | 35047 | 6 | — | 0540-pro.js |
| openPro | 35053 | 7 | — | 0540-pro.js |
| proStrip | 35064 | 18 | — | 0540-pro.js |
| fillPro | 35082 | 78 | — | 0540-pro.js |
| buyPro | 35160 | 4 | — | 0540-pro.js |
| restorePro | 35164 | 5 | — | 0540-pro.js |
| proChanged | 35170 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35186 | 30 | — | 0550-export.js |
| plainNumber | 35221 | 4 | — | 0550-export.js |
| clearHistImport | 35233 | 4 | histImport | 0550-export.js |
| importHistory | 35237 | 6 | histImport | 0550-export.js |
| csvContext | 35258 | 6 | — | 0550-export.js |
| readContext | 35264 | 13 | — | 0550-export.js |
| mapSnapshot | 35277 | 1 | — | 0550-export.js |
| fitFormOk | 35282 | 1 | — | 0550-export.js |
| histArith | 35283 | 1 | — | 0550-export.js |
| histValueOk | 35284 | 1 | — | 0550-export.js |
| saysExact | 35287 | 1 | — | 0550-export.js |
| keptValueOk | 35288 | 1 | — | 0550-export.js |
| histDec | 35296 | 1 | — | 0550-export.js |
| histKindCell | 35304 | 1 | — | 0550-export.js |
| histValueCell | 35311 | 1 | — | 0550-export.js |
| histSolFits | 35314 | 9 | — | 0550-export.js |
| histValueFits | 35326 | 21 | — | 0550-export.js |
| histToolFromFile | 35351 | 15 | — | 0550-export.js |
| exprForm | 35370 | 1 | — | 0550-export.js |
| histKeyExpr | 35371 | 1 | — | 0550-export.js |
| histFromComma | 35373 | 7 | — | 0550-export.js |
| histFromFile | 35384 | 6 | — | 0550-export.js |
| histExprFromFile | 35393 | 4 | — | 0550-export.js |
| histMinute | 35399 | 1 | — | 0550-export.js |
| histFileSame | 35412 | 23 | — | 0550-export.js |
| histAnswerKey | 35438 | 6 | — | 0550-export.js |
| histSameLine | 35447 | 2 | — | 0550-export.js |
| renumberRead | 35453 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35468 | 6 | — | 0550-export.js |
| parseHistoryFile | 35475 | 91 | — | 0550-export.js |
| histCsvKey | 35591 | 1 | — | 0550-export.js |
| readHistoryFile | 35600 | 85 | histPinned | 0550-export.js |
| historyFileText | 35689 | 1 | — | 0550-export.js |
| exportHistory | 35692 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35723 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35728 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35736 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35746 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35752 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35761 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35779 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35809 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35832 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35839 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35874 | 7 | — | 0570-back-pause.js |
| resetKeys | 35885 | 5 | — | 0570-back-pause.js |
| resetSheet | 35890 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35915 | 12 | — | 0570-back-pause.js |
| undoReady | 35929 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35933 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35935 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35938 | 7 | — | 0570-back-pause.js |
| resetAll | 35945 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35975 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35984 | 23 | — | 0570-back-pause.js |
| defsOf | 36007 | 1 | — | 0570-back-pause.js |
| namesGone | 36009 | 10 | — | 0570-back-pause.js |
| putBackLater | 36022 | 7 | — | 0570-back-pause.js |
| lostSheet | 36031 | 10 | — | 0570-back-pause.js |
| resetUndo | 36041 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36102 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36111 | 4 | — | 0570-back-pause.js |
| plainObj | 36115 | 1 | — | 0570-back-pause.js |
| keptInner | 36117 | 1 | — | 0570-back-pause.js |
| nameOk | 36119 | 1 | — | 0570-back-pause.js |
| textOk | 36120 | 1 | — | 0570-back-pause.js |
| defVarOk | 36121 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36122 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36125 | 2 | — | 0570-back-pause.js |
| backupValue | 36128 | 57 | — | 0570-back-pause.js |
| backupCheck | 36188 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36237 | 4 | — | 0570-back-pause.js |
| utf8Size | 36262 | 10 | — | 0570-back-pause.js |
| megabytes | 36272 | 1 | — | 0570-back-pause.js |
| groupedInt | 36273 | 1 | — | 0570-back-pause.js |
| backupOver | 36275 | 35 | — | 0570-back-pause.js |
| backupData | 36311 | 24 | — | 0570-back-pause.js |
| backupExport | 36335 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36372 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36386 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36404 | 13 | — | 0570-back-pause.js |
| backupArrived | 36418 | 7 | — | 0570-back-pause.js |
| backupSheet | 36426 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36456 | 1 | — | 0570-back-pause.js |
| defineEach | 36458 | 13 | — | 0570-back-pause.js |
| backupApply | 36471 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36522 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36523 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36556 | 3 | — | 0580-boot.js |
| activeSkin | 36559 | 1 | — | 0580-boot.js |
| skinFace | 36561 | 6 | — | 0580-boot.js |
| openSettingAt | 36568 | 8 | — | 0580-boot.js |
| openThemes | 36577 | 5 | — | 0580-boot.js |
| closeSkinTip | 36587 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36588 | 21 | skinTip | 0580-boot.js |
| tellBars | 36612 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36622 | 7 | — | 0580-boot.js |
| addKeyHint | 36630 | 4 | — | 0580-boot.js |
| syncKeyHints | 36634 | 6 | — | 0580-boot.js |
| fitKeyHints | 36642 | 13 | — | 0580-boot.js |
| applyTheme | 36656 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36687 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36711 | 20 | — | 0580-boot.js |
| chooseLanguage | 36734 | 5 | — | 0580-boot.js |
| langAutoLabel | 36740 | 5 | — | 0580-boot.js |
| langAutoNote | 36745 | 1 | — | 0580-boot.js |
| setLanguage | 36746 | 25 | — | 0580-boot.js |
| boot | 36795 | 29 | — | 0580-boot.js |
| startupMark | 36829 | 8 | — | 0580-boot.js |
| startEngine | 36837 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
