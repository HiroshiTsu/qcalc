# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,972、ページの関数の一番上の関数 1,781、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24561 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32640 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31656 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25978 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5704 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33549 | 253 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24305 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27422 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29463 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14644 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36400 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18007 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26637 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23390 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9650 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20696 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34692 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22383 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21468 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18230 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23182 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12083 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31252 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27794 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18794 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34389 | 146 | tools | 0480-tools-1.js |
| revShells | 17486 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17750 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5017 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15348 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12252 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1862 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2857 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1684 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11392 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1869 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2362 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27975 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8766 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2824 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28088 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31528 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1866 | 57 | 2 | keepLine, releaseKept |
| histSel | 1844 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1871 | 8 | 2 | liveCell, liveCellOff |
| page | 2153 | 8 | 2 | setPage, settingsChanged |
| sugData | 13394 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1846 | 5 | 2 | memAdd, memOp |
| backupTip | 38593 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1844 | 4 | 2 | closeNews, showNews |
| fromBand | 1872 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5633 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5633 | 3 | 2 | commit, commitWork |
| skinTip | 38658 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1844 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1871 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1942 | 2 | 2 | autoFold, foldKeys |
| refitT | 849 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 933 | 1 | 2 | openSettings, saveSettings |
| livePending | 1870 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5633 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12741 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13394 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37291 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 37901 | 1 | 2 | fileSaved, saveText |
| S | 898 | 81 | 1 | openSettings |
| NF | 965 | 46 | 1 | applyNumFmt |
| commaMode | 965 | 30 | 1 | applyNumFmt |
| engineReady | 3577 | 11 | 1 | startEngine |
| ansNos | 1702 | 10 | 1 | setAnsNos |
| PRO | 1244 | 6 | 1 | proChanged |
| dualKeys | 2362 | 6 | 1 | applyDualKeys |
| keysFolded | 2406 | 6 | 1 | foldKeys |
| rpnKeys | 2317 | 5 | 1 | buildKeypad |
| histTouching | 1885 | 4 | 1 | histTouchEnd |
| digitsSeen | 28885 | 4 | 1 | digitsMark |
| histReveal | 1875 | 3 | 1 | revealHistLine |
| pinch | 2002 | 3 | 1 | bindPinch |
| engineName | 36805 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1870 | 2 | 1 | showPreview |
| progEl | 2534 | 2 | 1 | progBand |
| rpnEl | 2734 | 2 | 1 | rpnPaint |
| previewTimer | 3577 | 2 | 1 | exprChanged |
| busyTimer | 5633 | 2 | 1 | commitWork |
| flashTimer | 5998 | 2 | 1 | flashRecorded |
| iRad | 15754 | 2 | 1 | computeCurveSolid |
| heldTimer | 378 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 585 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 827 | 1 | — | 0040-settings.js |
| clampText | 828 | 1 | — | 0040-settings.js |
| textFactor | 829 | 1 | — | 0040-settings.js |
| textScale | 830 | 1 | — | 0040-settings.js |
| histScale | 831 | 1 | — | 0040-settings.js |
| wrapMode | 839 | 1 | — | 0040-settings.js |
| wrapChars | 840 | 1 | — | 0040-settings.js |
| applyWrap | 841 | 5 | — | 0040-settings.js |
| applyTextSize | 850 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 866 | 5 | refitT | 0040-settings.js |
| setTextFactor | 873 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 947 | 4 | — | 0050-number-format.js |
| localeFormat | 954 | 11 | — | 0050-number-format.js |
| groupLike | 972 | 14 | — | 0050-number-format.js |
| applyNumFmt | 987 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1019 | 14 | — | 0050-number-format.js |
| isDigit | 1033 | 1 | — | 0050-number-format.js |
| ungroupDots | 1039 | 5 | — | 0050-number-format.js |
| unApart | 1047 | 1 | — | 0050-number-format.js |
| toInternal | 1048 | 12 | — | 0050-number-format.js |
| basedPoint | 1061 | 1 | — | 0050-number-format.js |
| toDisplay | 1066 | 1 | — | 0050-number-format.js |
| answerDisplay | 1068 | 1 | — | 0050-number-format.js |
| withSigns | 1069 | 7 | — | 0050-number-format.js |
| displayed | 1076 | 8 | — | 0050-number-format.js |
| mathSource | 1101 | 13 | — | 0050-number-format.js |
| commaMath | 1115 | 17 | — | 0050-number-format.js |
| decSign | 1133 | 1 | — | 0050-number-format.js |
| digitSpaces | 1145 | 27 | — | 0050-number-format.js |
| groupedRun | 1175 | 11 | — | 0050-number-format.js |
| barsProblem | 1189 | 5 | — | 0050-number-format.js |
| formatProblem | 1195 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1245 | 8 | — | 0060-pro.js |
| proOffered | 1253 | 1 | — | 0060-pro.js |
| hasPro | 1254 | 1 | — | 0060-pro.js |
| proGate | 1325 | 6 | — | 0060-pro.js |
| maxPrecision | 1331 | 1 | — | 0060-pro.js |
| try3dLeft | 1341 | 4 | — | 0060-pro.js |
| can3d | 1345 | 1 | — | 0060-pro.js |
| may3d | 1347 | 1 | — | 0060-pro.js |
| open3dOk | 1349 | 6 | — | 0060-pro.js |
| startTry3d | 1355 | 6 | — | 0060-pro.js |
| endTry3d | 1362 | 7 | — | 0060-pro.js |
| showTry3d | 1369 | 1 | — | 0060-pro.js |
| trycadLeft | 1374 | 1 | — | 0060-pro.js |
| trycadMark | 1378 | 1 | — | 0060-pro.js |
| trycadWasOn | 1379 | 1 | — | 0060-pro.js |
| cadOk | 1380 | 12 | — | 0060-pro.js |
| endTrycad | 1392 | 6 | — | 0060-pro.js |
| left3d | 1400 | 6 | — | 0060-pro.js |
| reviewApi | 1430 | 4 | — | 0060-pro.js |
| reviewRec | 1434 | 1 | — | 0060-pro.js |
| installTime | 1442 | 6 | — | 0060-pro.js |
| reviewWhy | 1449 | 22 | — | 0060-pro.js |
| reviewMoment | 1472 | 6 | — | 0060-pro.js |
| askReview | 1478 | 6 | — | 0060-pro.js |
| reviewNote | 1484 | 1 | — | 0060-pro.js |
| noteUse | 1490 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1495 | 9 | — | 0060-pro.js |
| reviewDone | 1505 | 7 | — | 0060-pro.js |
| decimalsOnly | 1519 | 1 | — | 0060-pro.js |
| withFraction | 1521 | 1 | — | 0060-pro.js |
| optsFor | 1522 | 4 | — | 0060-pro.js |
| addNotes | 1529 | 4 | — | 0060-pro.js |
| exactBeside | 1536 | 4 | — | 0060-pro.js |
| plainerForms | 1540 | 18 | — | 0060-pro.js |
| engineOpts | 1558 | 7 | — | 0060-pro.js |
| timeLimit | 1589 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1607 | 14 | — | 0070-history.js |
| histLineCheck | 1649 | 16 | — | 0070-history.js |
| validAnsNo | 1665 | 1 | — | 0070-history.js |
| histNoOf | 1683 | 1 | — | 0070-history.js |
| numberLines | 1686 | 6 | histNo | 0070-history.js |
| ansSkip | 1701 | 1 | — | 0070-history.js |
| setAnsNos | 1710 | 4 | ansNos | 0070-history.js |
| ansOf | 1716 | 13 | — | 0070-history.js |
| ansFollowHistory | 1731 | 9 | — | 0070-history.js |
| ansOfNow | 1741 | 7 | — | 0070-history.js |
| keepAsAns | 1750 | 15 | — | 0070-history.js |
| ansAgain | 1765 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1788 | 6 | — | 0070-history.js |
| ansNowAt | 1795 | 6 | — | 0070-history.js |
| toAsk | 1816 | 1 | — | 0070-history.js |
| askUses | 1817 | 16 | — | 0070-history.js |
| saveHistoryNow | 1834 | 1 | — | 0070-history.js |
| trimHistory | 1837 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1896 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1902 | 1 | — | 0080-elements-1.js |
| histUser | 1903 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1904 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1930 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1945 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1956 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1978 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1984 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2003 | 1 | — | 0080-elements-1.js |
| pinchApply | 2006 | 9 | — | 0080-elements-1.js |
| freezeLong | 2019 | 9 | — | 0080-elements-1.js |
| thawLong | 2028 | 1 | — | 0080-elements-1.js |
| bindPinch | 2029 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2139 | 1 | — | 0080-elements-1.js |
| makeKey | 2178 | 46 | — | 0080-elements-1.js |
| bindPress | 2227 | 25 | — | 0080-elements-1.js |
| openVarPop | 2255 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2267 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2273 | 1 | — | 0080-elements-1.js |
| symPage | 2277 | 23 | — | 0080-elements-1.js |
| symFields | 2301 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2318 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2364 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2387 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2388 | 12 | — | 0080-elements-1.js |
| foldKeys | 2407 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2423 | 35 | — | 0080-elements-1.js |
| setPage | 2458 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2471 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2484 | 9 | — | 0080-elements-1.js |
| progOn | 2504 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2505 | 4 | — | 0080-elements-1.js |
| progType | 2510 | 7 | — | 0080-elements-1.js |
| progInt | 2518 | 5 | — | 0080-elements-1.js |
| progParts | 2523 | 11 | — | 0080-elements-1.js |
| progBand | 2535 | 10 | progEl | 0080-elements-1.js |
| progSave | 2545 | 1 | — | 0080-elements-1.js |
| rpnClean | 2561 | 10 | — | 0080-elements-1.js |
| rpnItem | 2572 | 8 | — | 0080-elements-1.js |
| rpnLine | 2581 | 1 | — | 0080-elements-1.js |
| rpnFill | 2583 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2590 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2597 | 1 | — | 0080-elements-1.js |
| rpnSave | 2599 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2600 | 1 | — | 0080-elements-1.js |
| rpnKey | 2604 | 7 | — | 0080-elements-1.js |
| rpnArg | 2614 | 14 | — | 0080-elements-1.js |
| rpnWork | 2631 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2641 | 1 | — | 0080-elements-1.js |
| rpnTake | 2642 | 16 | — | 0080-elements-1.js |
| rpnOp | 2658 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2683 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2694 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2705 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2711 | 7 | — | 0080-elements-1.js |
| rpnShown | 2722 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2735 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2764 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2767 | 6 | — | 0080-elements-1.js |
| progRefresh | 2774 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2779 | 37 | — | 0080-elements-1.js |
| offerUndo | 2825 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2830 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2848 | 6 | — | 0080-elements-1.js |
| nfOpts | 2858 | 1 | — | 0080-elements-1.js |
| tgt | 2862 | 1 | — | 0080-elements-1.js |
| boxed | 2862 | 1 | — | 0080-elements-1.js |
| targetChanged | 2865 | 1 | — | 0080-elements-1.js |
| boxSelected | 2867 | 1 | — | 0080-elements-1.js |
| stepOver | 2869 | 1 | — | 0080-elements-1.js |
| insert | 2870 | 34 | — | 0080-elements-1.js |
| naturalKey | 2909 | 17 | — | 0080-elements-1.js |
| naturalMove | 2928 | 11 | — | 0080-elements-1.js |
| mlOn | 2947 | 1 | — | 0080-elements-1.js |
| mlSetup | 2958 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2989 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2991 | 1 | — | 0080-elements-1.js |
| mlFromField | 2995 | 22 | — | 0080-elements-1.js |
| mlPlain | 3017 | 5 | — | 0080-elements-1.js |
| mlChanged | 3024 | 9 | — | 0080-elements-1.js |
| mlText | 3033 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3034 | 2 | — | 0080-elements-1.js |
| mlWords | 3037 | 5 | — | 0080-elements-1.js |
| mlInsert | 3043 | 14 | — | 0080-elements-1.js |
| mlAction | 3058 | 8 | — | 0080-elements-1.js |
| action | 3066 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3156 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3275 | 14 | — | 0080-elements-1.js |
| autosize | 3289 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3311 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3318 | 15 | — | 0080-elements-1.js |
| revealX | 3333 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3356 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3391 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3392 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3428 | 1 | — | 0086-key-modes.js |
| kmParen | 3430 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3436 | 5 | — | 0086-key-modes.js |
| kmBuild | 3441 | 12 | — | 0086-key-modes.js |
| firstModes | 3454 | 5 | — | 0086-key-modes.js |
| kmTitle | 3459 | 1 | — | 0086-key-modes.js |
| kmChoose | 3460 | 5 | — | 0086-key-modes.js |
| kmSet | 3465 | 4 | — | 0086-key-modes.js |
| kmSync | 3470 | 23 | — | 0086-key-modes.js |
| kmLeave | 3494 | 1 | — | 0086-key-modes.js |
| focusExpr | 3495 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3509 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3528 | 9 | — | 0090-elements-2.js |
| givenExpr | 3544 | 23 | — | 0090-elements-2.js |
| normalizeField | 3567 | 7 | — | 0090-elements-2.js |
| noteField | 3584 | 9 | — | 0090-elements-2.js |
| stepField | 3593 | 13 | — | 0090-elements-2.js |
| syncTyping | 3608 | 1 | — | 0090-elements-2.js |
| exprChanged | 3609 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3630 | 1 | — | 0090-elements-2.js |
| asRead | 3631 | 1 | — | 0090-elements-2.js |
| treeProblem | 3633 | 23 | — | 0090-elements-2.js |
| isOpen | 3657 | 1 | — | 0090-elements-2.js |
| updateMathView | 3661 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3694 | 9 | — | 0090-elements-2.js |
| mathMarks | 3706 | 9 | — | 0090-elements-2.js |
| naturalSource | 3719 | 8 | — | 0090-elements-2.js |
| revealAt | 3727 | 10 | — | 0090-elements-2.js |
| revealIn | 3738 | 5 | — | 0090-elements-2.js |
| inputNotes | 3789 | 72 | — | 0090-elements-2.js |
| withNotes | 3863 | 10 | — | 0090-elements-2.js |
| previewFor | 3875 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3900 | 9 | — | 0090-elements-2.js |
| previewRefs | 3912 | 9 | — | 0090-elements-2.js |
| runPreview | 3921 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3960 | 17 | — | 0090-elements-2.js |
| resultOf | 3979 | 1 | — | 0090-elements-2.js |
| shownText | 3980 | 6 | — | 0090-elements-2.js |
| displayResult | 3986 | 7 | — | 0090-elements-2.js |
| copyResultText | 3995 | 5 | — | 0090-elements-2.js |
| latexOf | 4003 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4037 | 20 | — | 0090-elements-2.js |
| ungroupText | 4059 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4065 | 4 | — | 0090-elements-2.js |
| resultText | 4069 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4080 | 40 | — | 0090-elements-2.js |
| supText | 4133 | 1 | — | 0090-elements-2.js |
| topApprox | 4135 | 13 | — | 0090-elements-2.js |
| answerWords | 4151 | 6 | — | 0090-elements-2.js |
| resultLines | 4158 | 7 | — | 0090-elements-2.js |
| hasUnits | 4166 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4172 | 7 | — | 0090-elements-2.js |
| numberNodes | 4182 | 41 | — | 0090-elements-2.js |
| plainInto | 4224 | 14 | — | 0090-elements-2.js |
| groupText | 4244 | 14 | — | 0090-elements-2.js |
| mathWords | 4262 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4326 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4357 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4394 | 7 | — | 0090-elements-2.js |
| showResult | 4401 | 20 | — | 0090-elements-2.js |
| showReply | 4421 | 1 | — | 0090-elements-2.js |
| fitLines | 4424 | 33 | — | 0090-elements-2.js |
| isMathWord | 4460 | 1 | — | 0090-elements-2.js |
| mathResult | 4463 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4674 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4675 | 6 | — | 0090-elements-2.js |
| argName | 4761 | 8 | — | 0090-elements-2.js |
| argNames | 4769 | 1 | — | 0090-elements-2.js |
| kindText | 4770 | 7 | — | 0090-elements-2.js |
| localMessage | 4779 | 16 | — | 0090-elements-2.js |
| sayable | 4803 | 1 | — | 0090-elements-2.js |
| POLE | 4804 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4805 | 1 | — | 0090-elements-2.js |
| typedCall | 4807 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4811 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4822 | 1 | — | 0100-giac-1.js |
| casKind | 4826 | 4 | — | 0100-giac-1.js |
| lateReply | 4830 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4832 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4845 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4846 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4856 | 7 | — | 0100-giac-1.js |
| casHint | 4864 | 13 | — | 0100-giac-1.js |
| casLoad | 4880 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4884 | 9 | — | 0100-giac-1.js |
| casFailText | 4895 | 1 | — | 0100-giac-1.js |
| casPlain | 4902 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4903 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4908 | 6 | — | 0100-giac-1.js |
| casChecks | 4917 | 1 | — | 0100-giac-1.js |
| casSame | 4918 | 1 | — | 0100-giac-1.js |
| casClose | 4918 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4919 | 1 | — | 0100-giac-1.js |
| casCheck | 4919 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4926 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4956 | 21 | — | 0100-giac-1.js |
| casAngled | 4982 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4988 | 16 | — | 0100-giac-1.js |
| casSigned | 5007 | 9 | — | 0100-giac-1.js |
| casTry | 5017 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5165 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5188 | 64 | — | 0100-giac-1.js |
| whyNone | 5253 | 6 | — | 0100-giac-1.js |
| topArgs | 5260 | 10 | — | 0100-giac-1.js |
| orderNote | 5272 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5275 | 1 | — | 0100-giac-1.js |
| engineForm | 5276 | 1 | — | 0100-giac-1.js |
| exactAgain | 5287 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5298 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5336 | 15 | — | 0100-giac-1.js |
| quantityName | 5351 | 1 | — | 0100-giac-1.js |
| dimText | 5353 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5365 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5375 | 11 | — | 0100-giac-1.js |
| targetOf | 5386 | 19 | — | 0100-giac-1.js |
| dimSum | 5406 | 1 | — | 0100-giac-1.js |
| powersOf | 5407 | 1 | — | 0100-giac-1.js |
| sourceOf | 5409 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5428 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5429 | 1 | — | 0100-giac-1.js |
| otherKind | 5430 | 1 | — | 0100-giac-1.js |
| nearKind | 5433 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5483 | 25 | — | 0100-giac-1.js |
| showPreview | 5516 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5528 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5529 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5530 | 39 | — | 0100-giac-1.js |
| inchHint | 5572 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5586 | 1 | — | 0100-giac-1.js |
| symbolNote | 5589 | 21 | — | 0100-giac-1.js |
| inNote | 5611 | 4 | — | 0100-giac-1.js |
| inchNote | 5615 | 10 | — | 0100-giac-1.js |
| cutMessage | 5626 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5648 | 1 | — | 0100-giac-1.js |
| fieldStep | 5649 | 1 | — | 0100-giac-1.js |
| later | 5650 | 1 | — | 0100-giac-1.js |
| waits | 5651 | 1 | — | 0100-giac-1.js |
| commit | 5672 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5691 | 7 | — | 0100-giac-1.js |
| exactCame | 5701 | 3 | — | 0100-giac-1.js |
| commitWork | 5704 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5990 | 1 | — | 0100-giac-1.js |
| keptStale | 5991 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5995 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5999 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6009 | 12 | — | 0100-giac-1.js |
| keepLine | 6021 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6062 | 20 | — | 0100-giac-1.js |
| releaseKept | 6084 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6116 | 1 | — | 0100-giac-1.js |
| keptCut | 6123 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6174 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6199 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6231 | 16 | — | 0100-giac-1.js |
| definitionMade | 6247 | 27 | — | 0100-giac-1.js |
| setInput | 6274 | 12 | — | 0100-giac-1.js |
| hasAns | 6292 | 1 | — | 0110-giac-2.js |
| ansResolved | 6293 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6314 | 7 | — | 0110-giac-2.js |
| announce | 6346 | 7 | — | 0110-giac-2.js |
| formBoxes | 6379 | 1 | — | 0110-giac-2.js |
| cfRow | 6381 | 1 | — | 0110-giac-2.js |
| cfCol | 6382 | 1 | — | 0110-giac-2.js |
| cfOp | 6383 | 1 | — | 0110-giac-2.js |
| cfBig | 6384 | 1 | — | 0110-giac-2.js |
| cfT | 6385 | 1 | — | 0110-giac-2.js |
| cfLbl | 6386 | 1 | — | 0110-giac-2.js |
| textWidth | 6486 | 1 | — | 0110-giac-2.js |
| cfTeX | 6488 | 1 | — | 0110-giac-2.js |
| renderTeX | 6489 | 4 | — | 0110-giac-2.js |
| scanBox | 6497 | 11 | — | 0110-giac-2.js |
| boxText | 6509 | 5 | — | 0110-giac-2.js |
| asUnknown | 6517 | 5 | — | 0110-giac-2.js |
| formUnknown | 6525 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6527 | 9 | — | 0110-giac-2.js |
| formVar | 6537 | 5 | — | 0110-giac-2.js |
| formValue | 6542 | 10 | — | 0110-giac-2.js |
| eqNames | 6553 | 4 | — | 0110-giac-2.js |
| countEq | 6557 | 1 | — | 0110-giac-2.js |
| formProblems | 6559 | 36 | — | 0110-giac-2.js |
| formMissing | 6596 | 9 | — | 0110-giac-2.js |
| openForm | 6606 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6729 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6791 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6815 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6865 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6869 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6904 | 7 | — | 0110-giac-2.js |
| showCellPos | 6911 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6916 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6945 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6955 | 1 | — | 0110-giac-2.js |
| buildEquations | 6956 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6990 | 2 | — | 0110-giac-2.js |
| removeEquation | 6992 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7003 | 6 | — | 0110-giac-2.js |
| eqSide | 7010 | 5 | — | 0110-giac-2.js |
| solveExpr | 7015 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7029 | 4 | — | 0110-giac-2.js |
| closeForm | 7033 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7045 | 4 | — | 0110-giac-2.js |
| focusBox | 7052 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7061 | 11 | — | 0110-giac-2.js |
| formEnter | 7075 | 17 | — | 0110-giac-2.js |
| formChanged | 7092 | 68 | — | 0110-giac-2.js |
| revealResult | 7164 | 14 | — | 0110-giac-2.js |
| formInsert | 7179 | 17 | — | 0110-giac-2.js |
| formCalculate | 7196 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7229 | 8 | — | 0110-giac-2.js |
| formRestore | 7237 | 8 | — | 0110-giac-2.js |
| formRemember | 7246 | 19 | — | 0110-giac-2.js |
| keepDraft | 7268 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7273 | 5 | — | 0110-giac-2.js |
| formStep | 7279 | 14 | — | 0110-giac-2.js |
| formClear | 7293 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7304 | 23 | — | 0110-giac-2.js |
| matrixCells | 7328 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7338 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7351 | 8 | — | 0110-giac-2.js |
| tableIn | 7368 | 18 | — | 0110-giac-2.js |
| splitRow | 7386 | 1 | — | 0110-giac-2.js |
| pasteValue | 7393 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7401 | 10 | — | 0110-giac-2.js |
| pastedValues | 7412 | 7 | — | 0110-giac-2.js |
| pastedCells | 7420 | 8 | — | 0110-giac-2.js |
| pasteText | 7430 | 6 | — | 0110-giac-2.js |
| clipApi | 7439 | 1 | — | 0110-giac-2.js |
| clipShow | 7442 | 4 | — | 0110-giac-2.js |
| clipLook | 7446 | 8 | — | 0110-giac-2.js |
| clipPaste | 7454 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7467 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7536 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7545 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7574 | 27 | — | 0110-giac-2.js |
| parseBlock | 7602 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7616 | 21 | — | 0110-giac-2.js |
| formPaste | 7637 | 28 | — | 0110-giac-2.js |
| splitTop | 7667 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7678 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7721 | 9 | — | 0110-giac-2.js |
| hasX | 7736 | 1 | — | 0110-giac-2.js |
| r6 | 7737 | 1 | — | 0110-giac-2.js |
| eqVars | 7738 | 4 | — | 0110-giac-2.js |
| formGraphable | 7742 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7762 | 12 | — | 0110-giac-2.js |
| around | 7774 | 1 | — | 0110-giac-2.js |
| pairText | 7775 | 1 | — | 0110-giac-2.js |
| formGraph | 7776 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7860 | 11 | — | 0120-giac-3.js |
| plotSystem | 7872 | 15 | — | 0120-giac-3.js |
| matrixRows | 7898 | 15 | — | 0120-giac-3.js |
| graphRoute | 7913 | 39 | — | 0120-giac-3.js |
| graphOf | 7952 | 23 | — | 0120-giac-3.js |
| graphLabel | 7976 | 2 | — | 0120-giac-3.js |
| plottable | 7983 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7992 | 1 | — | 0120-giac-3.js |
| beforeClose | 7994 | 4 | — | 0120-giac-3.js |
| selectBox | 8000 | 17 | — | 0120-giac-3.js |
| firstPart | 8019 | 1 | — | 0120-giac-3.js |
| referenceParts | 8033 | 1 | — | 0120-giac-3.js |
| referenceText | 8034 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8035 | 1 | — | 0120-giac-3.js |
| lineRefs | 8037 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8038 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8065 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8087 | 1 | — | 0120-giac-3.js |
| asValue | 8090 | 1 | — | 0120-giac-3.js |
| refsPut | 8092 | 23 | — | 0120-giac-3.js |
| putAns | 8121 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8132 | 1 | — | 0120-giac-3.js |
| isOwnName | 8143 | 1 | — | 0120-giac-3.js |
| ansApart | 8144 | 1 | — | 0120-giac-3.js |
| ansFixed | 8145 | 12 | — | 0120-giac-3.js |
| ansNot | 8157 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8171 | 1 | — | 0120-giac-3.js |
| hasConstant | 8204 | 4 | — | 0120-giac-3.js |
| rowValue | 8209 | 9 | — | 0120-giac-3.js |
| insertText | 8222 | 1 | — | 0120-giac-3.js |
| wrapValue | 8223 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8226 | 7 | — | 0120-giac-3.js |
| roundHowText | 8234 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8240 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8246 | 1 | — | 0120-giac-3.js |
| sureZeros | 8251 | 5 | — | 0120-giac-3.js |
| farFrom | 8257 | 8 | — | 0120-giac-3.js |
| halfUlp | 8266 | 1 | — | 0120-giac-3.js |
| keptValue | 8274 | 10 | — | 0120-giac-3.js |
| applyUnc | 8286 | 1 | — | 0120-giac-3.js |
| settlePM | 8291 | 1 | — | 0120-giac-3.js |
| settleUnc | 8296 | 23 | — | 0120-giac-3.js |
| pmRight | 8336 | 1 | — | 0120-giac-3.js |
| lossKind | 8337 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8352 | 1 | — | 0120-giac-3.js |
| lossFound | 8356 | 18 | — | 0120-giac-3.js |
| settleLoss | 8376 | 35 | — | 0120-giac-3.js |
| lossPreview | 8413 | 6 | — | 0120-giac-3.js |
| decParts | 8421 | 1 | — | 0120-giac-3.js |
| sigDigits | 8423 | 1 | — | 0120-giac-3.js |
| roundSig | 8425 | 1 | — | 0120-giac-3.js |
| decAgree | 8427 | 1 | — | 0120-giac-3.js |
| curPrecision | 8429 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8433 | 1 | — | 0120-giac-3.js |
| ansBack | 8449 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8467 | 1 | — | 0120-giac-3.js |
| bigGet | 8473 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8476 | 1 | — | 0120-giac-3.js |
| bigTried | 8477 | 1 | — | 0120-giac-3.js |
| hpGet | 8478 | 1 | — | 0120-giac-3.js |
| selUnc | 8482 | 5 | — | 0120-giac-3.js |
| lineUsable | 8488 | 1 | — | 0120-giac-3.js |
| refApprox | 8490 | 7 | — | 0120-giac-3.js |
| refineRefs | 8501 | 36 | — | 0120-giac-3.js |
| askExact | 8547 | 8 | — | 0120-giac-3.js |
| askValue | 8555 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8565 | 23 | — | 0120-giac-3.js |
| knowSure | 8590 | 26 | — | 0120-giac-3.js |
| sureRefs | 8617 | 6 | — | 0120-giac-3.js |
| lineAgain | 8628 | 1 | — | 0120-giac-3.js |
| ungrouped | 8629 | 1 | — | 0120-giac-3.js |
| bigExact | 8630 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8671 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8683 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8689 | 4 | — | 0120-giac-3.js |
| insertResult | 8694 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8733 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8742 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8744 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8750 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8751 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8759 | 1 | — | 0120-giac-3.js |
| renderHistory | 8767 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8806 | 4 | — | 0120-giac-3.js |
| drawOlder | 8810 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8825 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8829 | 12 | — | 0120-giac-3.js |
| historyItem | 8842 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8905 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8931 | 16 | — | 0120-giac-3.js |
| oneItems | 8954 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8955 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8956 | 11 | — | 0120-giac-3.js |
| oneLines | 8967 | 14 | — | 0120-giac-3.js |
| edgeFade | 8983 | 6 | — | 0120-giac-3.js |
| fadeSel | 8993 | 1 | — | 0120-giac-3.js |
| fadesIn | 8994 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9007 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9019 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9050 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9102 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9103 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9111 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9146 | 1 | — | 0120-giac-3.js |
| historyMenu | 9147 | 93 | — | 0120-giac-3.js |
| functionOfX | 9243 | 8 | — | 0120-giac-3.js |
| outerParens | 9252 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9271 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9330 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9340 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9350 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9363 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9368 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9380 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9382 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9395 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9398 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9418 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9424 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9425 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9432 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9462 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9463 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9467 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9485 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9603 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9650 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9841 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9903 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9938 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9959 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11073 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11087 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11090 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11096 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11097 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11114 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11118 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11119 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11131 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11141 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11203 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11243 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11376 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11418 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11425 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11426 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11438 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11439 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11440 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11441 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11447 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11473 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11487 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11494 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11510 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11578 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11620 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11629 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11638 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11647 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11657 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11673 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11681 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11687 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11703 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11708 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11720 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11721 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11723 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11726 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11732 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11745 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11746 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11748 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11755 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11773 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11784 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11789 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11803 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11819 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11826 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11834 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11835 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11884 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11886 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11933 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11951 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11959 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11980 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11981 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11994 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12010 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12044 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12058 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12065 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12066 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12078 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12083 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12244 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12254 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12272 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12281 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12302 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12308 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12329 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12335 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12345 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12360 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12392 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12397 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12436 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12466 | 4 | — | 0150-a-line-of-the.js |
| layers | 12470 | 17 | — | 0150-a-line-of-the.js |
| panel | 12489 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12534 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12609 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12617 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12634 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12685 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12715 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12742 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12747 | 14 | — | 0160-examples.js |
| runStarter | 12761 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12771 | 1 | — | 0160-examples.js |
| useExample | 12913 | 4 | — | 0160-examples.js |
| openExamples | 12917 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12953 | 8 | — | 0170-catalogs.js |
| readCatalog | 12961 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13015 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13023 | 7 | — | 0170-catalogs.js |
| catName | 13071 | 1 | — | 0170-catalogs.js |
| openCatalog | 13233 | 68 | — | 0170-catalogs.js |
| localName | 13306 | 8 | — | 0170-catalogs.js |
| catalogRow | 13314 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13354 | 6 | — | 0170-catalogs.js |
| argSep | 13362 | 1 | — | 0170-catalogs.js |
| syntaxText | 13363 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13374 | 4 | — | 0170-catalogs.js |
| useItem | 13378 | 5 | — | 0170-catalogs.js |
| unitText | 13421 | 5 | — | 0170-catalogs.js |
| loadSugData | 13426 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13433 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13461 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13477 | 15 | — | 0170-catalogs.js |
| unitsIn | 13494 | 14 | — | 0170-catalogs.js |
| unitNote | 13508 | 1 | — | 0170-catalogs.js |
| conversionChips | 13538 | 13 | — | 0170-catalogs.js |
| nameChips | 13553 | 40 | — | 0170-catalogs.js |
| unitCategory | 13594 | 4 | — | 0170-catalogs.js |
| showSuggest | 13598 | 11 | — | 0170-catalogs.js |
| applySuggest | 13610 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13637 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13679 | 62 | — | 0170-catalogs.js |
| argContext | 13747 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13765 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13802 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13834 | 1 | — | 0180-plot.js |
| topParts | 13836 | 12 | — | 0180-plot.js |
| topEquals | 13849 | 9 | — | 0180-plot.js |
| polarText | 13859 | 1 | — | 0180-plot.js |
| lineItems | 13861 | 28 | — | 0180-plot.js |
| equal2dKey | 13893 | 1 | — | 0180-plot.js |
| equal2dFor | 13894 | 9 | — | 0180-plot.js |
| plotItems | 13903 | 7 | — | 0180-plot.js |
| itemDefines | 13913 | 1 | — | 0180-plot.js |
| boxKind | 13928 | 1 | — | 0180-plot.js |
| tRange | 13930 | 1 | — | 0180-plot.js |
| sampleCurve | 13932 | 28 | — | 0180-plot.js |
| marchCells | 13962 | 48 | — | 0180-plot.js |
| gridAxis | 14010 | 1 | — | 0180-plot.js |
| computeImplicit | 14012 | 50 | — | 0180-plot.js |
| implicitWindow | 14063 | 8 | — | 0180-plot.js |
| shownExpr | 14074 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14086 | 1 | — | 0190-sliders.js |
| fkLetters | 14089 | 4 | — | 0190-sliders.js |
| sliderLetters | 14093 | 10 | — | 0190-sliders.js |
| withSliders | 14104 | 4 | — | 0190-sliders.js |
| sliderOf | 14111 | 9 | — | 0190-sliders.js |
| sliderSet | 14120 | 5 | — | 0190-sliders.js |
| sliderValues | 14125 | 5 | — | 0190-sliders.js |
| sliderShown | 14130 | 1 | — | 0190-sliders.js |
| sliderBox | 14133 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14261 | 22 | — | 0190-sliders.js |
| sliderGif | 14285 | 39 | — | 0190-sliders.js |
| frameWithBand | 14325 | 12 | — | 0190-sliders.js |
| closedCurve | 14339 | 6 | — | 0190-sliders.js |
| selfCrossings | 14351 | 35 | — | 0190-sliders.js |
| crossesItself | 14386 | 40 | — | 0190-sliders.js |
| polarCover | 14435 | 42 | — | 0190-sliders.js |
| overlapShare | 14477 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14517 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14548 | 1 | — | 0190-sliders.js |
| curveValue | 14549 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14570 | 23 | — | 0190-sliders.js |
| computeCurves | 14593 | 12 | — | 0190-sliders.js |
| curvesBox | 14606 | 8 | — | 0190-sliders.js |
| drawCurves | 14614 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14634 | 10 | — | 0190-sliders.js |
| openPlot | 14644 | 213 | — | 0190-sliders.js |
| openPlotWith | 14865 | 30 | — | 0190-sliders.js |
| askEngine | 14900 | 4 | — | 0190-sliders.js |
| askNumber | 14909 | 4 | — | 0190-sliders.js |
| askText | 14915 | 1 | — | 0190-sliders.js |
| withoutC | 14919 | 8 | — | 0190-sliders.js |
| applyPending | 14928 | 45 | — | 0190-sliders.js |
| compute | 14973 | 98 | — | 0190-sliders.js |
| autoView | 15071 | 50 | — | 0190-sliders.js |
| ctlRoom | 15122 | 4 | — | 0190-sliders.js |
| withoutRoom | 15127 | 5 | — | 0190-sliders.js |
| gifRoom | 15133 | 5 | — | 0190-sliders.js |
| niceStep | 15138 | 6 | — | 0190-sliders.js |
| fmt | 15145 | 7 | — | 0190-sliders.js |
| gridValues | 15154 | 8 | — | 0190-sliders.js |
| viewOk | 15163 | 4 | — | 0190-sliders.js |
| draw | 15167 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15278 | 27 | — | 0190-sliders.js |
| shortValue | 15307 | 10 | — | 0190-sliders.js |
| zoom | 15317 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15348 | 134 | — | 0190-sliders.js |
| showPoint | 15482 | 22 | — | 0190-sliders.js |
| setItems | 15505 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15537 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15585 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15586 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15591 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15607 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15611 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15612 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15627 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15656 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15666 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15691 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15752 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15757 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15758 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15760 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15764 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15775 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15786 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15796 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15822 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15840 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15864 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15876 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15885 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15888 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15890 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15898 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15918 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15941 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15949 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15951 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15965 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15991 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15993 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15999 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16014 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16022 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16024 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16044 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16067 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16073 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16080 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16102 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16133 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16139 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16149 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16181 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16201 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16203 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16213 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16231 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16239 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16246 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16263 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16275 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16288 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16290 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16295 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16301 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16302 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16304 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16305 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16312 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16322 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16330 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16382 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16387 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16395 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16410 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16442 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16511 | 65 | — | 0230-area.js |
| syncAreaBox | 16577 | 8 | — | 0230-area.js |
| setAreaOpen | 16587 | 11 | — | 0230-area.js |
| revToggled | 16600 | 11 | — | 0230-area.js |
| revFailed | 16619 | 6 | — | 0230-area.js |
| revLit | 16625 | 1 | — | 0230-area.js |
| revTo3d | 16626 | 25 | — | 0230-area.js |
| revHint | 16653 | 13 | — | 0230-area.js |
| revReady | 16668 | 7 | — | 0230-area.js |
| buildShapes | 16679 | 27 | — | 0230-area.js |
| buildShapes2d | 16706 | 1 | — | 0230-area.js |
| drawShape2d | 16709 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16721 | 23 | — | 0230-area.js |
| areaG | 16744 | 1 | — | 0230-area.js |
| areaTyped | 16748 | 1 | — | 0230-area.js |
| areaPairChanged | 16749 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16821 | 16 | — | 0230-area.js |
| findCrossings | 16841 | 44 | — | 0230-area.js |
| crossingsOver | 16888 | 12 | — | 0230-area.js |
| niceNumber | 16902 | 14 | — | 0230-area.js |
| short | 16916 | 1 | — | 0230-area.js |
| splitRoots | 16918 | 8 | — | 0230-area.js |
| computeArea | 16929 | 12 | — | 0230-area.js |
| areaNotDrawn | 16942 | 10 | — | 0230-area.js |
| areaKey | 16953 | 4 | — | 0230-area.js |
| showAreaMode | 16957 | 7 | — | 0230-area.js |
| setAreaMode | 16964 | 11 | — | 0230-area.js |
| revealArea | 16976 | 9 | — | 0230-area.js |
| computeAreaOnly | 16986 | 95 | — | 0230-area.js |
| seriesY | 17083 | 11 | — | 0230-area.js |
| drawArea | 17094 | 88 | — | 0230-area.js |
| fmtK | 17183 | 5 | — | 0230-area.js |
| revState | 17189 | 4 | — | 0230-area.js |
| revUndoable | 17193 | 12 | — | 0230-area.js |
| revRestore | 17205 | 7 | — | 0230-area.js |
| revOpen | 17213 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17232 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17233 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17235 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17240 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17252 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17255 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17268 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17283 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17332 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17339 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17346 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17357 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17380 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17401 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17415 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17425 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17429 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17484 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17486 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17632 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17659 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17750 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17896 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17928 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17941 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17957 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17958 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17960 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17972 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17985 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17992 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17996 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18007 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18213 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18230 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18396 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18414 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18417 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18441 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18461 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18468 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18493 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18506 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18572 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18685 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18720 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18733 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18763 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18785 | 1 | — | 0260-volume.js |
| shapeTo3d | 18787 | 7 | — | 0260-volume.js |
| buildVolume3d | 18794 | 146 | — | 0260-volume.js |
| volumeAuto | 18942 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18954 | 7 | — | 0260-volume.js |
| drawSphere | 18963 | 26 | — | 0260-volume.js |
| clearVolume | 18990 | 8 | — | 0260-volume.js |
| setVolumeShade | 19000 | 15 | — | 0260-volume.js |
| solidNow | 19023 | 7 | — | 0260-volume.js |
| showSolidValues | 19030 | 17 | — | 0260-volume.js |
| solidRefresh | 19048 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19053 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19060 | 30 | — | 0260-volume.js |
| volumeSetup | 19091 | 10 | — | 0260-volume.js |
| realRegion | 19111 | 10 | — | 0260-volume.js |
| findRealRegion | 19121 | 58 | — | 0260-volume.js |
| signChanges | 19180 | 9 | — | 0260-volume.js |
| polar | 19189 | 1 | — | 0260-volume.js |
| regionExpr | 19192 | 6 | — | 0260-volume.js |
| regionNumeric | 19200 | 10 | — | 0260-volume.js |
| regionDigits | 19211 | 1 | — | 0260-volume.js |
| regionExact | 19217 | 1 | — | 0260-volume.js |
| regionIntegral | 19220 | 8 | — | 0260-volume.js |
| aboutValue | 19229 | 1 | — | 0260-volume.js |
| computeVolume | 19232 | 32 | — | 0260-volume.js |
| encOffer | 19267 | 9 | — | 0260-volume.js |
| computeSurface | 19278 | 71 | — | 0260-volume.js |
| encD | 19372 | 1 | — | 0260-volume.js |
| encGrid | 19374 | 5 | — | 0260-volume.js |
| encParts | 19380 | 22 | — | 0260-volume.js |
| encEdge | 19404 | 14 | — | 0260-volume.js |
| nearSimples | 19419 | 12 | — | 0260-volume.js |
| nearSimple | 19431 | 1 | — | 0260-volume.js |
| shiftSq | 19433 | 1 | — | 0260-volume.js |
| encValues | 19435 | 1 | — | 0260-volume.js |
| encRound | 19437 | 39 | — | 0260-volume.js |
| encRect | 19478 | 33 | — | 0260-volume.js |
| encSum | 19513 | 28 | — | 0260-volume.js |
| encNumeric | 19543 | 6 | — | 0260-volume.js |
| encText | 19550 | 12 | — | 0260-volume.js |
| encExpr | 19564 | 13 | — | 0260-volume.js |
| encIntegral | 19579 | 20 | — | 0260-volume.js |
| encRegion | 19602 | 34 | — | 0260-volume.js |
| computeEnclosed | 19637 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19727 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19728 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19741 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19753 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19774 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19776 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19876 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19949 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19966 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19966 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19968 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19976 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19991 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19999 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20005 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20040 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20050 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20062 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20146 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20152 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20161 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20240 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20242 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20251 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20276 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20307 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20373 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20393 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20406 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20417 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20418 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20424 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20482 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20483 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20483 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20484 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20485 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20486 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20487 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20524 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20538 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20539 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20545 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20569 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20578 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20613 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20620 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20623 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20630 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20648 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20655 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20683 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20690 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20695 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20696 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20886 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20899 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20949 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20957 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20973 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21007 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21025 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21026 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21033 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21039 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21051 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21056 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21071 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21090 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21111 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21161 | 10 | — | 0290-3d-plot-1.js |
| labText | 21172 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21175 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21176 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21187 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21202 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21207 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21226 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21241 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21270 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21272 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21274 | 1 | — | 0290-3d-plot-1.js |
| digits | 21276 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21286 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21290 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21297 | 29 | — | 0290-3d-plot-1.js |
| digText | 21327 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21336 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21338 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21340 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21344 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21356 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21436 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21445 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21461 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21468 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21641 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21668 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21697 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21718 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21730 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21743 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21756 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21814 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21817 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21846 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21924 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21955 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21996 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22041 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22048 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22054 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22063 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22068 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22074 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22075 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22076 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22080 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22081 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22082 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22090 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22142 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22166 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22223 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22253 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22286 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22310 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22317 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22376 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22383 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22594 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22613 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22656 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22659 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22660 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22662 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22666 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22672 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22787 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22836 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22856 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22991 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23004 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23061 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23182 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23347 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23390 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23591 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23612 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23614 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23625 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23644 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23675 | 1 | — | 0310-3d-plot-3.js |
| pp | 23677 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23680 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23687 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23697 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23704 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23742 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23782 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23790 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23797 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23827 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23829 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23836 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23853 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23867 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23942 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24057 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24127 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24156 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24209 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24234 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24293 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24305 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24557 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24561 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25348 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25361 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25382 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25413 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25633 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25634 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25636 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25645 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25646 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25648 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25651 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25652 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25658 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25669 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25670 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25683 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25716 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25730 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25750 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25773 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25797 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25817 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25834 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25839 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25845 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25859 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25860 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25877 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25903 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25914 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25938 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25951 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25978 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26521 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26527 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26529 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26548 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26606 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26610 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26616 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26624 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26637 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26842 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26899 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26902 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26905 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26906 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26907 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26933 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26940 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26952 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26961 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26981 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27004 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27010 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27014 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27033 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27071 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27115 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27149 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27151 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27152 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27158 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27160 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27172 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27185 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27197 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27208 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27227 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27240 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27262 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27269 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27281 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27286 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27331 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27359 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27374 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27422 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27645 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27670 | 14 | — | 0380-user-definitions.js |
| noteNames | 27685 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27704 | 8 | — | 0380-user-definitions.js |
| noArgument | 27713 | 1 | — | 0380-user-definitions.js |
| savedForm | 27715 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27720 | 30 | — | 0380-user-definitions.js |
| renameDef | 27754 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27765 | 5 | — | 0380-user-definitions.js |
| defsNow | 27771 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27777 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27793 | 1 | — | 0380-user-definitions.js |
| openDefs | 27794 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27949 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27957 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27976 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28004 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28014 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28015 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28024 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28035 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28045 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28089 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28110 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28122 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28135 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28148 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28149 | 28 | — | 0400-history-search-selection.js |
| selKey | 28182 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28183 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28207 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28232 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28240 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28269 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28277 | 12 | — | 0400-history-search-selection.js |
| selMore | 28289 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28362 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28367 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28379 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28380 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28396 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28405 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28435 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28449 | 7 | — | 0410-memory-keys.js |
| showMemory | 28456 | 10 | — | 0410-memory-keys.js |
| memOp | 28472 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28491 | 1 | — | 0410-memory-keys.js |
| memRecall | 28500 | 3 | — | 0410-memory-keys.js |
| memAdd | 28505 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28575 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28589 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28606 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28611 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28628 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28638 | 5 | — | 0420-what-is-new.js |
| CARDS | 28645 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28653 | 5 | — | 0420-what-is-new.js |
| closeNews | 28660 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28661 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28705 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28728 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28729 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28732 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28743 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28745 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28774 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28784 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28789 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28798 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28848 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28850 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28866 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28876 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28886 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28894 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28896 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28917 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28939 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28957 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28966 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28983 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28986 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28992 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29001 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29011 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29022 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29047 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29051 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29058 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29079 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29080 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29094 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29100 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29106 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29121 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29225 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29232 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29260 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29266 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29275 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29282 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29289 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29291 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29297 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29302 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29307 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29308 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29309 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29318 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29323 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29334 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29341 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29365 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29368 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29385 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29416 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29423 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29426 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29429 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29433 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29444 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29463 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29685 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29702 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29704 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29712 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29716 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29723 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29732 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29739 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29746 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29769 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29770 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29774 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29786 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29800 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29862 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29895 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29982 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29995 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30032 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30034 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30036 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30039 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30046 | 1 | — | 0440-everyday-calculations.js |
| grown | 30049 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30051 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30130 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30132 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30171 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30178 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30180 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30181 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30183 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30183 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30185 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30187 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30190 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30194 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30194 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30196 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30197 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30198 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30200 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30202 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30215 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30219 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30220 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30224 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30283 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30293 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30303 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30401 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30475 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30524 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30601 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30645 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30655 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30715 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30722 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30724 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30744 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30745 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30746 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30748 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30751 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30752 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30798 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30813 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30817 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30823 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30829 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30876 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30892 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30894 | 5 | — | 0460-statistics-1.js |
| statNum | 30900 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30915 | 5 | — | 0460-statistics-1.js |
| statVal | 30924 | 4 | — | 0460-statistics-1.js |
| statPlain | 30936 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30947 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30959 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30971 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30984 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30991 | 4 | — | 0460-statistics-1.js |
| statMedian | 31001 | 1 | — | 0460-statistics-1.js |
| statSum | 31005 | 5 | — | 0460-statistics-1.js |
| statOne | 31011 | 17 | — | 0460-statistics-1.js |
| allSame | 31031 | 1 | — | 0460-statistics-1.js |
| statLine | 31034 | 17 | — | 0460-statistics-1.js |
| statR2 | 31053 | 10 | — | 0460-statistics-1.js |
| statModels | 31064 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31184 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31198 | 1 | — | 0460-statistics-1.js |
| notePut | 31199 | 1 | — | 0460-statistics-1.js |
| noteSum | 31200 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31201 | 21 | — | 0460-statistics-1.js |
| slipKey | 31250 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31252 | 155 | — | 0460-statistics-1.js |
| importDecode | 31422 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31440 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31461 | 7 | — | 0460-statistics-1.js |
| importParse | 31469 | 33 | — | 0460-statistics-1.js |
| importFailText | 31502 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31515 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31530 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31606 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31630 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31636 | 2 | — | 0460-statistics-1.js |
| noteWord | 31640 | 1 | — | 0460-statistics-1.js |
| noteUses | 31642 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31656 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32345 | 9 | — | 0470-statistics-2.js |
| DISTS | 32355 | 7 | — | 0470-statistics-2.js |
| distCheck | 32364 | 7 | — | 0470-statistics-2.js |
| distPdf | 32372 | 14 | — | 0470-statistics-2.js |
| distMoments | 32407 | 7 | — | 0470-statistics-2.js |
| distRange | 32414 | 8 | — | 0470-statistics-2.js |
| distExpr | 32428 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32445 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32488 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32516 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32532 | 8 | — | 0470-statistics-2.js |
| tickNum | 32540 | 1 | — | 0470-statistics-2.js |
| binStep | 32544 | 10 | — | 0470-statistics-2.js |
| statPoly | 32555 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32576 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32578 | 1 | — | 0470-statistics-2.js |
| statsNow | 32584 | 1 | — | 0470-statistics-2.js |
| statsWith | 32591 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32603 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32626 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32640 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33390 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33396 | 5 | — | 0470-statistics-2.js |
| unitKind | 33411 | 1 | — | 0470-statistics-2.js |
| convUnits | 33414 | 1 | — | 0470-statistics-2.js |
| unitShort | 33416 | 1 | — | 0470-statistics-2.js |
| unitName | 33418 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33420 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33421 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33423 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33425 | 4 | — | 0470-statistics-2.js |
| plainText | 33435 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33437 | 6 | — | 0470-statistics-2.js |
| currencySign | 33444 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33451 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33453 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33456 | 1 | — | 0470-statistics-2.js |
| unitParts | 33458 | 12 | — | 0470-statistics-2.js |
| unitWords | 33471 | 1 | — | 0470-statistics-2.js |
| unitFind | 33473 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33495 | 33 | — | 0470-statistics-2.js |
| openConverter | 33530 | 5 | — | 0470-statistics-2.js |
| convertPane | 33542 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33549 | 253 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34008 | 1 | — | 0480-tools-1.js |
| toolMatches | 34009 | 6 | — | 0480-tools-1.js |
| toolTexts | 34020 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34033 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34042 | 4 | — | 0480-tools-1.js |
| toolMoment | 34051 | 1 | — | 0480-tools-1.js |
| toolCopy | 34052 | 1 | — | 0480-tools-1.js |
| toolKeep | 34053 | 1 | — | 0480-tools-1.js |
| toolMemo | 34055 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34056 | 1 | — | 0480-tools-1.js |
| itApi | 34057 | 8 | — | 0480-tools-1.js |
| loadCAD | 34066 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34072 | 4 | — | 0480-tools-1.js |
| cadApi | 34076 | 12 | — | 0480-tools-1.js |
| openCAD | 34088 | 4 | — | 0480-tools-1.js |
| pickCad | 34094 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34119 | 8 | — | 0480-tools-1.js |
| cadArrived | 34127 | 26 | — | 0480-tools-1.js |
| loadAR | 34154 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34157 | 4 | — | 0480-tools-1.js |
| arApi | 34163 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34170 | 3 | — | 0480-tools-1.js |
| loadTech | 34176 | 4 | — | 0480-tools-1.js |
| jsonOf | 34180 | 1 | — | 0480-tools-1.js |
| techApi | 34181 | 23 | — | 0480-tools-1.js |
| openTech | 34204 | 3 | — | 0480-tools-1.js |
| openToolLine | 34208 | 1 | — | 0480-tools-1.js |
| itKindOf | 34213 | 17 | — | 0480-tools-1.js |
| itWork | 34230 | 4 | — | 0480-tools-1.js |
| itPreview | 34235 | 8 | — | 0480-tools-1.js |
| itCommit | 34244 | 13 | — | 0480-tools-1.js |
| updateItBand | 34260 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34276 | 3 | — | 0480-tools-1.js |
| useTool | 34279 | 11 | — | 0480-tools-1.js |
| toolRow | 34290 | 5 | — | 0480-tools-1.js |
| openTools | 34295 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34361 | 2 | — | 0480-tools-1.js |
| PV | 34364 | 23 | — | 0480-tools-1.js |
| PHYS | 34389 | 146 | — | 0480-tools-1.js |
| sigDigits | 34536 | 8 | — | 0480-tools-1.js |
| sigRound | 34548 | 16 | — | 0480-tools-1.js |
| unitShow | 34565 | 1 | — | 0480-tools-1.js |
| supNum | 34566 | 1 | — | 0480-tools-1.js |
| unitDim | 34569 | 8 | — | 0480-tools-1.js |
| closedExpr | 34580 | 1 | — | 0480-tools-1.js |
| physValue | 34581 | 16 | — | 0480-tools-1.js |
| physParse | 34598 | 6 | — | 0480-tools-1.js |
| physAsk | 34617 | 1 | — | 0480-tools-1.js |
| physGate | 34619 | 21 | — | 0480-tools-1.js |
| physSolve | 34640 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34692 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34889 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34890 | 1 | — | 0480-tools-1.js |
| prRng | 34893 | 5 | — | 0480-tools-1.js |
| prGcd | 34898 | 1 | — | 0480-tools-1.js |
| prQ | 34899 | 1 | — | 0480-tools-1.js |
| prQtext | 34900 | 1 | — | 0480-tools-1.js |
| prPoly | 34903 | 9 | — | 0480-tools-1.js |
| prMake | 34913 | 75 | — | 0480-tools-1.js |
| prSteps | 34989 | 1 | — | 0480-tools-1.js |
| prAsk | 34990 | 6 | — | 0480-tools-1.js |
| prAnswer | 34997 | 8 | — | 0480-tools-1.js |
| prParts | 35006 | 7 | — | 0480-tools-1.js |
| prJudge | 35014 | 23 | — | 0480-tools-1.js |
| prHint | 35038 | 11 | — | 0480-tools-1.js |
| prRedo | 35049 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35050 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35051 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35055 | 2 | — | 0480-tools-1.js |
| prIsIT | 35057 | 1 | — | 0480-tools-1.js |
| prSub | 35058 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35059 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35060 | 76 | — | 0480-tools-1.js |
| prAskIT | 35136 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35162 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35174 | 18 | — | 0480-tools-1.js |
| prHintIT | 35193 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35221 | 32 | — | 0480-tools-1.js |
| itGoName | 35369 | 6 | — | 0490-tools-2.js |
| itGo | 35375 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35380 | 23 | — | 0490-tools-2.js |
| openITIndex | 35403 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35417 | 13 | — | 0490-tools-2.js |
| prPrint | 35430 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35440 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35550 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35634 | 1 | — | 0490-tools-2.js |
| cardOf | 35643 | 1 | — | 0490-tools-2.js |
| levelName | 35644 | 1 | — | 0490-tools-2.js |
| openLearn | 35645 | 30 | — | 0490-tools-2.js |
| cardGraph | 35676 | 37 | — | 0490-tools-2.js |
| cardExample | 35717 | 18 | — | 0490-tools-2.js |
| cardSection | 35735 | 1 | — | 0490-tools-2.js |
| symLearned | 35752 | 1 | — | 0490-tools-2.js |
| symDictInto | 35753 | 25 | — | 0490-tools-2.js |
| symExample | 35782 | 7 | — | 0490-tools-2.js |
| symSlider | 35790 | 28 | — | 0490-tools-2.js |
| openSymCard | 35819 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35846 | 33 | — | 0490-tools-2.js |
| openCard | 35880 | 34 | — | 0490-tools-2.js |
| autoArgs | 35915 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35916 | 27 | — | 0490-tools-2.js |
| keyWhere | 35947 | 8 | — | 0490-tools-2.js |
| howShown | 35955 | 1 | — | 0490-tools-2.js |
| howGo | 35956 | 1 | — | 0490-tools-2.js |
| howRow | 35957 | 9 | — | 0490-tools-2.js |
| cardForLine | 35967 | 24 | — | 0490-tools-2.js |
| cardKeys | 35992 | 1 | — | 0490-tools-2.js |
| cardHow | 35997 | 7 | — | 0490-tools-2.js |
| lsE | 36005 | 1 | — | 0490-tools-2.js |
| lsS | 36006 | 1 | — | 0490-tools-2.js |
| ownText | 36008 | 1 | — | 0490-tools-2.js |
| lessonFill | 36019 | 10 | — | 0490-tools-2.js |
| prHow | 36031 | 1 | — | 0490-tools-2.js |
| unitSheet | 36034 | 10 | — | 0490-tools-2.js |
| newestLine | 36047 | 1 | — | 0490-tools-2.js |
| openToolId | 36048 | 1 | — | 0490-tools-2.js |
| open3dTry | 36049 | 7 | — | 0490-tools-2.js |
| needLine | 36056 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36057 | 36 | — | 0490-tools-2.js |
| openAppCard | 36093 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36112 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36117 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36125 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36137 | 8 | — | 0500-lists.js |
| openLists | 36145 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36169 | 2 | — | 0510-result-actions.js |
| copyActs | 36171 | 1 | — | 0510-result-actions.js |
| valueSheet | 36172 | 6 | — | 0510-result-actions.js |
| resultSheet | 36186 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36199 | 7 | — | 0510-result-actions.js |
| keepResult | 36214 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36224 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36400 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36608 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36650 | 1 | — | 0520-settings.js |
| updateChips | 36651 | 12 | — | 0520-settings.js |
| fitBar | 36671 | 6 | — | 0520-settings.js |
| fitEntry | 36696 | 27 | — | 0520-settings.js |
| fieldInSight | 36725 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36735 | 10 | — | 0520-settings.js |
| precisionOther | 36746 | 6 | — | 0520-settings.js |
| cycle | 36752 | 7 | — | 0520-settings.js |
| quickNow | 36763 | 1 | — | 0520-settings.js |
| quickSheet | 36764 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36786 | 6 | — | 0520-settings.js |
| saveSettings | 36797 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36815 | 5 | — | 0530-about.js |
| shareApp | 36821 | 6 | — | 0530-about.js |
| sendFeedback | 36829 | 9 | — | 0530-about.js |
| openAbout | 36838 | 51 | — | 0530-about.js |
| loadLicenses | 36890 | 10 | — | 0530-about.js |
| openLicenses | 36900 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36929 | 1 | — | 0540-pro.js |
| proPrompt | 36935 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36972 | 5 | — | 0540-pro.js |
| openTerms | 36980 | 1 | — | 0540-pro.js |
| cautionLine | 36986 | 4 | — | 0540-pro.js |
| joinSentences | 36991 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36996 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37008 | 1 | — | 0540-pro.js |
| PRO_LINE | 37010 | 24 | — | 0540-pro.js |
| PRO_INFO | 37035 | 32 | — | 0540-pro.js |
| proFeatures | 37071 | 7 | — | 0540-pro.js |
| proIco | 37101 | 6 | — | 0540-pro.js |
| freeFeatures | 37108 | 6 | — | 0540-pro.js |
| openPro | 37114 | 7 | — | 0540-pro.js |
| proStrip | 37125 | 18 | — | 0540-pro.js |
| fillPro | 37143 | 78 | — | 0540-pro.js |
| buyPro | 37221 | 4 | — | 0540-pro.js |
| restorePro | 37225 | 5 | — | 0540-pro.js |
| proChanged | 37231 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37247 | 30 | — | 0550-export.js |
| plainNumber | 37282 | 4 | — | 0550-export.js |
| clearHistImport | 37294 | 4 | histImport | 0550-export.js |
| importHistory | 37298 | 6 | histImport | 0550-export.js |
| csvContext | 37319 | 6 | — | 0550-export.js |
| readContext | 37325 | 13 | — | 0550-export.js |
| mapSnapshot | 37338 | 1 | — | 0550-export.js |
| fitFormOk | 37343 | 1 | — | 0550-export.js |
| histArith | 37344 | 1 | — | 0550-export.js |
| histValueOk | 37345 | 1 | — | 0550-export.js |
| saysExact | 37348 | 1 | — | 0550-export.js |
| keptValueOk | 37349 | 1 | — | 0550-export.js |
| histDec | 37357 | 1 | — | 0550-export.js |
| histKindCell | 37365 | 1 | — | 0550-export.js |
| histValueCell | 37373 | 1 | — | 0550-export.js |
| histSolFits | 37376 | 9 | — | 0550-export.js |
| histValueFits | 37388 | 21 | — | 0550-export.js |
| histToolFromFile | 37413 | 15 | — | 0550-export.js |
| exprForm | 37432 | 1 | — | 0550-export.js |
| histKeyExpr | 37433 | 1 | — | 0550-export.js |
| histFromComma | 37435 | 7 | — | 0550-export.js |
| histFromFile | 37446 | 6 | — | 0550-export.js |
| histExprFromFile | 37455 | 4 | — | 0550-export.js |
| histMinute | 37461 | 1 | — | 0550-export.js |
| histFileSame | 37474 | 23 | — | 0550-export.js |
| histAnswerKey | 37500 | 6 | — | 0550-export.js |
| histSameLine | 37509 | 2 | — | 0550-export.js |
| renumberRead | 37515 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37530 | 6 | — | 0550-export.js |
| parseHistoryFile | 37537 | 94 | — | 0550-export.js |
| histCsvKey | 37656 | 1 | — | 0550-export.js |
| readHistoryFile | 37665 | 85 | histPinned | 0550-export.js |
| historyFileText | 37754 | 1 | — | 0550-export.js |
| exportHistory | 37757 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37781 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37786 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37794 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37804 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37810 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37819 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37837 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37867 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37890 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 37902 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 37913 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37951 | 7 | — | 0570-back-pause.js |
| resetKeys | 37962 | 5 | — | 0570-back-pause.js |
| resetSheet | 37967 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37992 | 12 | — | 0570-back-pause.js |
| undoReady | 38006 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38010 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38012 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38015 | 7 | — | 0570-back-pause.js |
| resetAll | 38022 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38052 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38061 | 23 | — | 0570-back-pause.js |
| defsOf | 38084 | 1 | — | 0570-back-pause.js |
| namesGone | 38086 | 10 | — | 0570-back-pause.js |
| putBackLater | 38099 | 7 | — | 0570-back-pause.js |
| lostSheet | 38108 | 10 | — | 0570-back-pause.js |
| resetUndo | 38118 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38179 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38188 | 4 | — | 0570-back-pause.js |
| plainObj | 38192 | 1 | — | 0570-back-pause.js |
| keptInner | 38194 | 1 | — | 0570-back-pause.js |
| nameOk | 38196 | 1 | — | 0570-back-pause.js |
| textOk | 38197 | 1 | — | 0570-back-pause.js |
| defVarOk | 38198 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38199 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38202 | 2 | — | 0570-back-pause.js |
| backupValue | 38205 | 57 | — | 0570-back-pause.js |
| backupCheck | 38265 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38314 | 4 | — | 0570-back-pause.js |
| utf8Size | 38339 | 10 | — | 0570-back-pause.js |
| megabytes | 38349 | 1 | — | 0570-back-pause.js |
| groupedInt | 38350 | 1 | — | 0570-back-pause.js |
| backupOver | 38352 | 35 | — | 0570-back-pause.js |
| backupData | 38388 | 24 | — | 0570-back-pause.js |
| backupExport | 38412 | 31 | — | 0570-back-pause.js |
| backupSaved | 38444 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38458 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38476 | 13 | — | 0570-back-pause.js |
| backupArrived | 38490 | 7 | — | 0570-back-pause.js |
| backupSheet | 38498 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38528 | 1 | — | 0570-back-pause.js |
| defineEach | 38530 | 13 | — | 0570-back-pause.js |
| backupApply | 38543 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38594 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38595 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38628 | 3 | — | 0580-boot.js |
| activeSkin | 38631 | 1 | — | 0580-boot.js |
| skinFace | 38633 | 6 | — | 0580-boot.js |
| openSettingAt | 38640 | 8 | — | 0580-boot.js |
| openThemes | 38649 | 5 | — | 0580-boot.js |
| closeSkinTip | 38659 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38660 | 21 | skinTip | 0580-boot.js |
| tellBars | 38684 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38694 | 7 | — | 0580-boot.js |
| addKeyHint | 38702 | 4 | — | 0580-boot.js |
| syncKeyHints | 38706 | 6 | — | 0580-boot.js |
| fitKeyHints | 38714 | 13 | — | 0580-boot.js |
| applyTheme | 38728 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38759 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38784 | 19 | — | 0580-boot.js |
| chooseLanguage | 38806 | 5 | — | 0580-boot.js |
| langAutoLabel | 38812 | 5 | — | 0580-boot.js |
| langAutoNote | 38817 | 1 | — | 0580-boot.js |
| setLanguage | 38818 | 25 | — | 0580-boot.js |
| boot | 38867 | 29 | — | 0580-boot.js |
| startupMark | 38901 | 8 | — | 0580-boot.js |
| startEngine | 38909 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
