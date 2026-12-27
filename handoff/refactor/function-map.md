# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,046、ページの関数の一番上の関数 1,789、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24582 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32711 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31727 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25999 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5710 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33621 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24326 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27453 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29530 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14665 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36474 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18028 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26668 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23411 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9668 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20717 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34766 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22404 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21489 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18251 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23203 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12101 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31323 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27850 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18815 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34463 | 146 | tools | 0480-tools-1.js |
| revShells | 17507 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17771 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5020 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15369 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12270 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1862 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2857 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1684 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11410 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1869 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2362 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28031 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8784 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2824 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28144 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31599 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1866 | 57 | 2 | keepLine, releaseKept |
| histSel | 1844 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1871 | 8 | 2 | liveCell, liveCellOff |
| page | 2153 | 8 | 2 | setPage, settingsChanged |
| sugData | 13412 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1846 | 5 | 2 | memAdd, memOp |
| backupTip | 38667 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1844 | 4 | 2 | closeNews, showNews |
| fromBand | 1872 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5639 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5639 | 3 | 2 | commit, commitWork |
| skinTip | 38732 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1844 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1871 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1942 | 2 | 2 | autoFold, foldKeys |
| refitT | 849 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 933 | 1 | 2 | openSettings, saveSettings |
| livePending | 1870 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3577 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5639 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12759 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13412 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37365 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 37975 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 28944 | 4 | 1 | digitsMark |
| histReveal | 1875 | 3 | 1 | revealHistLine |
| pinch | 2002 | 3 | 1 | bindPinch |
| engineName | 36879 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1870 | 2 | 1 | showPreview |
| progEl | 2534 | 2 | 1 | progBand |
| rpnEl | 2734 | 2 | 1 | rpnPaint |
| previewTimer | 3577 | 2 | 1 | exprChanged |
| busyTimer | 5639 | 2 | 1 | commitWork |
| flashTimer | 6003 | 2 | 1 | flashRecorded |
| iRad | 15775 | 2 | 1 | computeCurveSolid |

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
| stopPreview | 3923 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3924 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3963 | 17 | — | 0090-elements-2.js |
| resultOf | 3982 | 1 | — | 0090-elements-2.js |
| shownText | 3983 | 6 | — | 0090-elements-2.js |
| displayResult | 3989 | 7 | — | 0090-elements-2.js |
| copyResultText | 3998 | 5 | — | 0090-elements-2.js |
| latexOf | 4006 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4040 | 20 | — | 0090-elements-2.js |
| ungroupText | 4062 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4068 | 4 | — | 0090-elements-2.js |
| resultText | 4072 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4083 | 40 | — | 0090-elements-2.js |
| supText | 4136 | 1 | — | 0090-elements-2.js |
| topApprox | 4138 | 13 | — | 0090-elements-2.js |
| answerWords | 4154 | 6 | — | 0090-elements-2.js |
| resultLines | 4161 | 7 | — | 0090-elements-2.js |
| hasUnits | 4169 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4175 | 7 | — | 0090-elements-2.js |
| numberNodes | 4185 | 41 | — | 0090-elements-2.js |
| plainInto | 4227 | 14 | — | 0090-elements-2.js |
| groupText | 4247 | 14 | — | 0090-elements-2.js |
| mathWords | 4265 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4329 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4360 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4397 | 7 | — | 0090-elements-2.js |
| showResult | 4404 | 20 | — | 0090-elements-2.js |
| showReply | 4424 | 1 | — | 0090-elements-2.js |
| fitLines | 4427 | 33 | — | 0090-elements-2.js |
| isMathWord | 4463 | 1 | — | 0090-elements-2.js |
| mathResult | 4466 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4677 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4678 | 6 | — | 0090-elements-2.js |
| argName | 4764 | 8 | — | 0090-elements-2.js |
| argNames | 4772 | 1 | — | 0090-elements-2.js |
| kindText | 4773 | 7 | — | 0090-elements-2.js |
| localMessage | 4782 | 16 | — | 0090-elements-2.js |
| sayable | 4806 | 1 | — | 0090-elements-2.js |
| POLE | 4807 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4808 | 1 | — | 0090-elements-2.js |
| typedCall | 4810 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4814 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4825 | 1 | — | 0100-giac-1.js |
| casKind | 4829 | 4 | — | 0100-giac-1.js |
| lateReply | 4833 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4835 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4848 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4849 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4859 | 7 | — | 0100-giac-1.js |
| casHint | 4867 | 13 | — | 0100-giac-1.js |
| casLoad | 4883 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4887 | 9 | — | 0100-giac-1.js |
| casFailText | 4898 | 1 | — | 0100-giac-1.js |
| casPlain | 4905 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4906 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4911 | 6 | — | 0100-giac-1.js |
| casChecks | 4920 | 1 | — | 0100-giac-1.js |
| casSame | 4921 | 1 | — | 0100-giac-1.js |
| casClose | 4921 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4922 | 1 | — | 0100-giac-1.js |
| casCheck | 4922 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4929 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4959 | 21 | — | 0100-giac-1.js |
| casAngled | 4985 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4991 | 16 | — | 0100-giac-1.js |
| casSigned | 5010 | 9 | — | 0100-giac-1.js |
| casTry | 5020 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5168 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5191 | 64 | — | 0100-giac-1.js |
| whyNone | 5256 | 6 | — | 0100-giac-1.js |
| topArgs | 5263 | 10 | — | 0100-giac-1.js |
| orderNote | 5275 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5278 | 1 | — | 0100-giac-1.js |
| engineForm | 5279 | 1 | — | 0100-giac-1.js |
| exactAgain | 5290 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5301 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5339 | 15 | — | 0100-giac-1.js |
| quantityName | 5354 | 1 | — | 0100-giac-1.js |
| dimText | 5356 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5368 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5378 | 11 | — | 0100-giac-1.js |
| targetOf | 5390 | 19 | — | 0100-giac-1.js |
| dimSum | 5410 | 1 | — | 0100-giac-1.js |
| powersOf | 5411 | 1 | — | 0100-giac-1.js |
| sourceOf | 5413 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5432 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5433 | 1 | — | 0100-giac-1.js |
| otherKind | 5434 | 1 | — | 0100-giac-1.js |
| nearKind | 5437 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5489 | 25 | — | 0100-giac-1.js |
| showPreview | 5522 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5534 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5535 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5536 | 39 | — | 0100-giac-1.js |
| inchHint | 5578 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5592 | 1 | — | 0100-giac-1.js |
| symbolNote | 5595 | 21 | — | 0100-giac-1.js |
| inNote | 5617 | 4 | — | 0100-giac-1.js |
| inchNote | 5621 | 10 | — | 0100-giac-1.js |
| cutMessage | 5632 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5654 | 1 | — | 0100-giac-1.js |
| fieldStep | 5655 | 1 | — | 0100-giac-1.js |
| later | 5656 | 1 | — | 0100-giac-1.js |
| waits | 5657 | 1 | — | 0100-giac-1.js |
| commit | 5678 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5697 | 7 | — | 0100-giac-1.js |
| exactCame | 5707 | 3 | — | 0100-giac-1.js |
| commitWork | 5710 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5995 | 1 | — | 0100-giac-1.js |
| keptStale | 5996 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6000 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6004 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6014 | 12 | — | 0100-giac-1.js |
| keepLine | 6026 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6067 | 20 | — | 0100-giac-1.js |
| releaseKept | 6089 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6121 | 1 | — | 0100-giac-1.js |
| keptCut | 6128 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6179 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6204 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6236 | 16 | — | 0100-giac-1.js |
| definitionMade | 6252 | 27 | — | 0100-giac-1.js |
| setInput | 6279 | 12 | — | 0100-giac-1.js |
| hasAns | 6297 | 1 | — | 0110-giac-2.js |
| ansResolved | 6298 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6319 | 7 | — | 0110-giac-2.js |
| announce | 6351 | 7 | — | 0110-giac-2.js |
| formBoxes | 6384 | 1 | — | 0110-giac-2.js |
| cfRow | 6386 | 1 | — | 0110-giac-2.js |
| cfCol | 6387 | 1 | — | 0110-giac-2.js |
| cfOp | 6388 | 1 | — | 0110-giac-2.js |
| cfBig | 6389 | 1 | — | 0110-giac-2.js |
| cfT | 6390 | 1 | — | 0110-giac-2.js |
| cfLbl | 6391 | 1 | — | 0110-giac-2.js |
| textWidth | 6491 | 1 | — | 0110-giac-2.js |
| cfTeX | 6493 | 1 | — | 0110-giac-2.js |
| renderTeX | 6494 | 4 | — | 0110-giac-2.js |
| scanBox | 6502 | 11 | — | 0110-giac-2.js |
| boxText | 6514 | 5 | — | 0110-giac-2.js |
| asUnknown | 6522 | 5 | — | 0110-giac-2.js |
| formUnknown | 6530 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6532 | 9 | — | 0110-giac-2.js |
| formVar | 6542 | 5 | — | 0110-giac-2.js |
| formValue | 6547 | 10 | — | 0110-giac-2.js |
| eqNames | 6558 | 4 | — | 0110-giac-2.js |
| countEq | 6562 | 1 | — | 0110-giac-2.js |
| formProblems | 6564 | 36 | — | 0110-giac-2.js |
| formMissing | 6601 | 9 | — | 0110-giac-2.js |
| openForm | 6611 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6734 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6796 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6820 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6870 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6874 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6909 | 7 | — | 0110-giac-2.js |
| showCellPos | 6916 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6921 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6950 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6960 | 1 | — | 0110-giac-2.js |
| buildEquations | 6961 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6995 | 2 | — | 0110-giac-2.js |
| removeEquation | 6997 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7008 | 6 | — | 0110-giac-2.js |
| eqSide | 7015 | 5 | — | 0110-giac-2.js |
| solveExpr | 7020 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7034 | 4 | — | 0110-giac-2.js |
| closeForm | 7038 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7050 | 4 | — | 0110-giac-2.js |
| focusBox | 7057 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7066 | 11 | — | 0110-giac-2.js |
| formEnter | 7080 | 17 | — | 0110-giac-2.js |
| formChanged | 7097 | 68 | — | 0110-giac-2.js |
| revealResult | 7169 | 14 | — | 0110-giac-2.js |
| formInsert | 7184 | 17 | — | 0110-giac-2.js |
| formCalculate | 7201 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7234 | 8 | — | 0110-giac-2.js |
| formRestore | 7242 | 8 | — | 0110-giac-2.js |
| formRemember | 7251 | 19 | — | 0110-giac-2.js |
| keepDraft | 7273 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7278 | 5 | — | 0110-giac-2.js |
| formStep | 7284 | 14 | — | 0110-giac-2.js |
| formClear | 7298 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7309 | 23 | — | 0110-giac-2.js |
| matrixCells | 7333 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7343 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7356 | 8 | — | 0110-giac-2.js |
| tableIn | 7373 | 18 | — | 0110-giac-2.js |
| splitRow | 7391 | 1 | — | 0110-giac-2.js |
| pasteValue | 7407 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7415 | 10 | — | 0110-giac-2.js |
| pastedValues | 7426 | 7 | — | 0110-giac-2.js |
| pastedCells | 7434 | 8 | — | 0110-giac-2.js |
| pasteText | 7444 | 6 | — | 0110-giac-2.js |
| clipApi | 7453 | 1 | — | 0110-giac-2.js |
| clipShow | 7456 | 4 | — | 0110-giac-2.js |
| clipLook | 7460 | 8 | — | 0110-giac-2.js |
| clipPaste | 7468 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7481 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7550 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7559 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7588 | 27 | — | 0110-giac-2.js |
| parseBlock | 7616 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7630 | 21 | — | 0110-giac-2.js |
| formPaste | 7651 | 28 | — | 0110-giac-2.js |
| splitTop | 7681 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7692 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7735 | 9 | — | 0110-giac-2.js |
| hasX | 7750 | 1 | — | 0110-giac-2.js |
| r6 | 7751 | 1 | — | 0110-giac-2.js |
| eqVars | 7752 | 4 | — | 0110-giac-2.js |
| formGraphable | 7756 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7776 | 12 | — | 0110-giac-2.js |
| around | 7788 | 1 | — | 0110-giac-2.js |
| pairText | 7789 | 1 | — | 0110-giac-2.js |
| formGraph | 7790 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7874 | 11 | — | 0120-giac-3.js |
| plotSystem | 7886 | 15 | — | 0120-giac-3.js |
| matrixRows | 7912 | 15 | — | 0120-giac-3.js |
| graphRoute | 7927 | 39 | — | 0120-giac-3.js |
| graphOf | 7966 | 23 | — | 0120-giac-3.js |
| graphLabel | 7990 | 2 | — | 0120-giac-3.js |
| plottable | 7997 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8006 | 1 | — | 0120-giac-3.js |
| beforeClose | 8008 | 4 | — | 0120-giac-3.js |
| selectBox | 8014 | 17 | — | 0120-giac-3.js |
| firstPart | 8033 | 1 | — | 0120-giac-3.js |
| referenceParts | 8047 | 1 | — | 0120-giac-3.js |
| referenceText | 8048 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8049 | 1 | — | 0120-giac-3.js |
| lineRefs | 8051 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8052 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8079 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8101 | 1 | — | 0120-giac-3.js |
| asValue | 8104 | 1 | — | 0120-giac-3.js |
| refsPut | 8106 | 23 | — | 0120-giac-3.js |
| putAns | 8135 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8146 | 1 | — | 0120-giac-3.js |
| isOwnName | 8157 | 1 | — | 0120-giac-3.js |
| ansApart | 8158 | 1 | — | 0120-giac-3.js |
| ansFixed | 8159 | 12 | — | 0120-giac-3.js |
| ansNot | 8171 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8185 | 1 | — | 0120-giac-3.js |
| hasConstant | 8218 | 4 | — | 0120-giac-3.js |
| rowValue | 8223 | 9 | — | 0120-giac-3.js |
| insertText | 8236 | 1 | — | 0120-giac-3.js |
| wrapValue | 8237 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8240 | 7 | — | 0120-giac-3.js |
| roundHowText | 8248 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8254 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8260 | 1 | — | 0120-giac-3.js |
| sureZeros | 8265 | 5 | — | 0120-giac-3.js |
| farFrom | 8271 | 8 | — | 0120-giac-3.js |
| halfUlp | 8280 | 1 | — | 0120-giac-3.js |
| keptValue | 8288 | 10 | — | 0120-giac-3.js |
| applyUnc | 8300 | 1 | — | 0120-giac-3.js |
| settlePM | 8305 | 1 | — | 0120-giac-3.js |
| settleUnc | 8310 | 23 | — | 0120-giac-3.js |
| pmRight | 8350 | 1 | — | 0120-giac-3.js |
| lossKind | 8351 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8366 | 1 | — | 0120-giac-3.js |
| lossFound | 8370 | 18 | — | 0120-giac-3.js |
| settleLoss | 8390 | 35 | — | 0120-giac-3.js |
| lossPreview | 8427 | 6 | — | 0120-giac-3.js |
| decParts | 8435 | 1 | — | 0120-giac-3.js |
| sigDigits | 8437 | 1 | — | 0120-giac-3.js |
| roundSig | 8439 | 1 | — | 0120-giac-3.js |
| decAgree | 8441 | 1 | — | 0120-giac-3.js |
| curPrecision | 8443 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8447 | 1 | — | 0120-giac-3.js |
| ansBack | 8463 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8481 | 1 | — | 0120-giac-3.js |
| bigGet | 8487 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8490 | 1 | — | 0120-giac-3.js |
| bigTried | 8491 | 1 | — | 0120-giac-3.js |
| hpGet | 8492 | 1 | — | 0120-giac-3.js |
| selUnc | 8496 | 5 | — | 0120-giac-3.js |
| lineUsable | 8502 | 1 | — | 0120-giac-3.js |
| refApprox | 8504 | 7 | — | 0120-giac-3.js |
| refineRefs | 8515 | 36 | — | 0120-giac-3.js |
| askExact | 8561 | 8 | — | 0120-giac-3.js |
| askValue | 8569 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8583 | 23 | — | 0120-giac-3.js |
| knowSure | 8608 | 26 | — | 0120-giac-3.js |
| sureRefs | 8635 | 6 | — | 0120-giac-3.js |
| lineAgain | 8646 | 1 | — | 0120-giac-3.js |
| ungrouped | 8647 | 1 | — | 0120-giac-3.js |
| bigExact | 8648 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8689 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8701 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8707 | 4 | — | 0120-giac-3.js |
| insertResult | 8712 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8751 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8760 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8762 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8768 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8769 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8777 | 1 | — | 0120-giac-3.js |
| renderHistory | 8785 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8824 | 4 | — | 0120-giac-3.js |
| drawOlder | 8828 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8843 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8847 | 12 | — | 0120-giac-3.js |
| historyItem | 8860 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8923 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8949 | 16 | — | 0120-giac-3.js |
| oneItems | 8972 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8973 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8974 | 11 | — | 0120-giac-3.js |
| oneLines | 8985 | 14 | — | 0120-giac-3.js |
| edgeFade | 9001 | 6 | — | 0120-giac-3.js |
| fadeSel | 9011 | 1 | — | 0120-giac-3.js |
| fadesIn | 9012 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9025 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9037 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9068 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9120 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9121 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9129 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9164 | 1 | — | 0120-giac-3.js |
| historyMenu | 9165 | 93 | — | 0120-giac-3.js |
| functionOfX | 9261 | 8 | — | 0120-giac-3.js |
| outerParens | 9270 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9289 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9348 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9358 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9368 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9381 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9386 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9398 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9400 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9413 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9416 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9436 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9442 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9443 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9450 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9480 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9481 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9485 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9503 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9621 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9668 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9859 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9921 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9956 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9977 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11091 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11105 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11108 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11114 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11115 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11132 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11136 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11137 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11149 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11159 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11221 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11261 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11394 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11436 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11443 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11444 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11456 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11457 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11458 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11459 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11465 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11491 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11505 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11512 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11528 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11596 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11638 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11647 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11656 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11665 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11675 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11691 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11699 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11705 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11721 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11726 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11738 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11739 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11741 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11744 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11750 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11763 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11764 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11766 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11773 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11791 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11802 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11807 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11821 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11837 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11844 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11852 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11853 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11902 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11904 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11951 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11969 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11977 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11998 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11999 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 12012 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12028 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12062 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12076 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12083 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12084 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12096 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12101 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12262 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12272 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12290 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12299 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12320 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12326 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12347 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12353 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12363 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12378 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12410 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12415 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12454 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12484 | 4 | — | 0150-a-line-of-the.js |
| layers | 12488 | 17 | — | 0150-a-line-of-the.js |
| panel | 12507 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12552 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12627 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12635 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12652 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12703 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12733 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12760 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12765 | 14 | — | 0160-examples.js |
| runStarter | 12779 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12789 | 1 | — | 0160-examples.js |
| useExample | 12931 | 4 | — | 0160-examples.js |
| openExamples | 12935 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12971 | 8 | — | 0170-catalogs.js |
| readCatalog | 12979 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13033 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13041 | 7 | — | 0170-catalogs.js |
| catName | 13089 | 1 | — | 0170-catalogs.js |
| openCatalog | 13251 | 68 | — | 0170-catalogs.js |
| localName | 13324 | 8 | — | 0170-catalogs.js |
| catalogRow | 13332 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13372 | 6 | — | 0170-catalogs.js |
| argSep | 13380 | 1 | — | 0170-catalogs.js |
| syntaxText | 13381 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13392 | 4 | — | 0170-catalogs.js |
| useItem | 13396 | 5 | — | 0170-catalogs.js |
| unitText | 13439 | 5 | — | 0170-catalogs.js |
| loadSugData | 13444 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13451 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13479 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13495 | 15 | — | 0170-catalogs.js |
| unitsIn | 13512 | 14 | — | 0170-catalogs.js |
| unitNote | 13526 | 1 | — | 0170-catalogs.js |
| conversionChips | 13559 | 13 | — | 0170-catalogs.js |
| nameChips | 13574 | 40 | — | 0170-catalogs.js |
| unitCategory | 13615 | 4 | — | 0170-catalogs.js |
| showSuggest | 13619 | 11 | — | 0170-catalogs.js |
| applySuggest | 13631 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13658 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13700 | 62 | — | 0170-catalogs.js |
| argContext | 13768 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13786 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13823 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13855 | 1 | — | 0180-plot.js |
| topParts | 13857 | 12 | — | 0180-plot.js |
| topEquals | 13870 | 9 | — | 0180-plot.js |
| polarText | 13880 | 1 | — | 0180-plot.js |
| lineItems | 13882 | 28 | — | 0180-plot.js |
| equal2dKey | 13914 | 1 | — | 0180-plot.js |
| equal2dFor | 13915 | 9 | — | 0180-plot.js |
| plotItems | 13924 | 7 | — | 0180-plot.js |
| itemDefines | 13934 | 1 | — | 0180-plot.js |
| boxKind | 13949 | 1 | — | 0180-plot.js |
| tRange | 13951 | 1 | — | 0180-plot.js |
| sampleCurve | 13953 | 28 | — | 0180-plot.js |
| marchCells | 13983 | 48 | — | 0180-plot.js |
| gridAxis | 14031 | 1 | — | 0180-plot.js |
| computeImplicit | 14033 | 50 | — | 0180-plot.js |
| implicitWindow | 14084 | 8 | — | 0180-plot.js |
| shownExpr | 14095 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14107 | 1 | — | 0190-sliders.js |
| fkLetters | 14110 | 4 | — | 0190-sliders.js |
| sliderLetters | 14114 | 10 | — | 0190-sliders.js |
| withSliders | 14125 | 4 | — | 0190-sliders.js |
| sliderOf | 14132 | 9 | — | 0190-sliders.js |
| sliderSet | 14141 | 5 | — | 0190-sliders.js |
| sliderValues | 14146 | 5 | — | 0190-sliders.js |
| sliderShown | 14151 | 1 | — | 0190-sliders.js |
| sliderBox | 14154 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14282 | 22 | — | 0190-sliders.js |
| sliderGif | 14306 | 39 | — | 0190-sliders.js |
| frameWithBand | 14346 | 12 | — | 0190-sliders.js |
| closedCurve | 14360 | 6 | — | 0190-sliders.js |
| selfCrossings | 14372 | 35 | — | 0190-sliders.js |
| crossesItself | 14407 | 40 | — | 0190-sliders.js |
| polarCover | 14456 | 42 | — | 0190-sliders.js |
| overlapShare | 14498 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14538 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14569 | 1 | — | 0190-sliders.js |
| curveValue | 14570 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14591 | 23 | — | 0190-sliders.js |
| computeCurves | 14614 | 12 | — | 0190-sliders.js |
| curvesBox | 14627 | 8 | — | 0190-sliders.js |
| drawCurves | 14635 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14655 | 10 | — | 0190-sliders.js |
| openPlot | 14665 | 213 | — | 0190-sliders.js |
| openPlotWith | 14886 | 30 | — | 0190-sliders.js |
| askEngine | 14921 | 4 | — | 0190-sliders.js |
| askNumber | 14930 | 4 | — | 0190-sliders.js |
| askText | 14936 | 1 | — | 0190-sliders.js |
| withoutC | 14940 | 8 | — | 0190-sliders.js |
| applyPending | 14949 | 45 | — | 0190-sliders.js |
| compute | 14994 | 98 | — | 0190-sliders.js |
| autoView | 15092 | 50 | — | 0190-sliders.js |
| ctlRoom | 15143 | 4 | — | 0190-sliders.js |
| withoutRoom | 15148 | 5 | — | 0190-sliders.js |
| gifRoom | 15154 | 5 | — | 0190-sliders.js |
| niceStep | 15159 | 6 | — | 0190-sliders.js |
| fmt | 15166 | 7 | — | 0190-sliders.js |
| gridValues | 15175 | 8 | — | 0190-sliders.js |
| viewOk | 15184 | 4 | — | 0190-sliders.js |
| draw | 15188 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15299 | 27 | — | 0190-sliders.js |
| shortValue | 15328 | 10 | — | 0190-sliders.js |
| zoom | 15338 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15369 | 134 | — | 0190-sliders.js |
| showPoint | 15503 | 22 | — | 0190-sliders.js |
| setItems | 15526 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15558 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15606 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15607 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15612 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15628 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15632 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15633 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15648 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15677 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15687 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15712 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15773 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15778 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15779 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15781 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15785 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15796 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15807 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15817 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15843 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15861 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15885 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15897 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15906 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15909 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15911 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15919 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15939 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15962 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15970 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15972 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15986 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16012 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16014 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16020 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16035 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16043 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16045 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16065 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16088 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16094 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16101 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16123 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16154 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16160 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16170 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16202 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16222 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16224 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16234 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16252 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16260 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16267 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16284 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16296 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16309 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16311 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16316 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16322 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16323 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16325 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16326 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16333 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16343 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16351 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16403 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16408 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16416 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16431 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16463 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16532 | 65 | — | 0230-area.js |
| syncAreaBox | 16598 | 8 | — | 0230-area.js |
| setAreaOpen | 16608 | 11 | — | 0230-area.js |
| revToggled | 16621 | 11 | — | 0230-area.js |
| revFailed | 16640 | 6 | — | 0230-area.js |
| revLit | 16646 | 1 | — | 0230-area.js |
| revTo3d | 16647 | 25 | — | 0230-area.js |
| revHint | 16674 | 13 | — | 0230-area.js |
| revReady | 16689 | 7 | — | 0230-area.js |
| buildShapes | 16700 | 27 | — | 0230-area.js |
| buildShapes2d | 16727 | 1 | — | 0230-area.js |
| drawShape2d | 16730 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16742 | 23 | — | 0230-area.js |
| areaG | 16765 | 1 | — | 0230-area.js |
| areaTyped | 16769 | 1 | — | 0230-area.js |
| areaPairChanged | 16770 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16842 | 16 | — | 0230-area.js |
| findCrossings | 16862 | 44 | — | 0230-area.js |
| crossingsOver | 16909 | 12 | — | 0230-area.js |
| niceNumber | 16923 | 14 | — | 0230-area.js |
| short | 16937 | 1 | — | 0230-area.js |
| splitRoots | 16939 | 8 | — | 0230-area.js |
| computeArea | 16950 | 12 | — | 0230-area.js |
| areaNotDrawn | 16963 | 10 | — | 0230-area.js |
| areaKey | 16974 | 4 | — | 0230-area.js |
| showAreaMode | 16978 | 7 | — | 0230-area.js |
| setAreaMode | 16985 | 11 | — | 0230-area.js |
| revealArea | 16997 | 9 | — | 0230-area.js |
| computeAreaOnly | 17007 | 95 | — | 0230-area.js |
| seriesY | 17104 | 11 | — | 0230-area.js |
| drawArea | 17115 | 88 | — | 0230-area.js |
| fmtK | 17204 | 5 | — | 0230-area.js |
| revState | 17210 | 4 | — | 0230-area.js |
| revUndoable | 17214 | 12 | — | 0230-area.js |
| revRestore | 17226 | 7 | — | 0230-area.js |
| revOpen | 17234 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17253 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17254 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17256 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17261 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17273 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17276 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17289 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17304 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17353 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17360 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17367 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17378 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17401 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17422 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17436 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17446 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17450 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17505 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17507 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17653 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17680 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17771 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17917 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17949 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17962 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17978 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17979 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17981 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17993 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18006 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18013 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18017 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18028 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18234 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18251 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18417 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18435 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18438 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18462 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18482 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18489 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18514 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18527 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18593 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18706 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18741 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18754 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18784 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18806 | 1 | — | 0260-volume.js |
| shapeTo3d | 18808 | 7 | — | 0260-volume.js |
| buildVolume3d | 18815 | 146 | — | 0260-volume.js |
| volumeAuto | 18963 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18975 | 7 | — | 0260-volume.js |
| drawSphere | 18984 | 26 | — | 0260-volume.js |
| clearVolume | 19011 | 8 | — | 0260-volume.js |
| setVolumeShade | 19021 | 15 | — | 0260-volume.js |
| solidNow | 19044 | 7 | — | 0260-volume.js |
| showSolidValues | 19051 | 17 | — | 0260-volume.js |
| solidRefresh | 19069 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19074 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19081 | 30 | — | 0260-volume.js |
| volumeSetup | 19112 | 10 | — | 0260-volume.js |
| realRegion | 19132 | 10 | — | 0260-volume.js |
| findRealRegion | 19142 | 58 | — | 0260-volume.js |
| signChanges | 19201 | 9 | — | 0260-volume.js |
| polar | 19210 | 1 | — | 0260-volume.js |
| regionExpr | 19213 | 6 | — | 0260-volume.js |
| regionNumeric | 19221 | 10 | — | 0260-volume.js |
| regionDigits | 19232 | 1 | — | 0260-volume.js |
| regionExact | 19238 | 1 | — | 0260-volume.js |
| regionIntegral | 19241 | 8 | — | 0260-volume.js |
| aboutValue | 19250 | 1 | — | 0260-volume.js |
| computeVolume | 19253 | 32 | — | 0260-volume.js |
| encOffer | 19288 | 9 | — | 0260-volume.js |
| computeSurface | 19299 | 71 | — | 0260-volume.js |
| encD | 19393 | 1 | — | 0260-volume.js |
| encGrid | 19395 | 5 | — | 0260-volume.js |
| encParts | 19401 | 22 | — | 0260-volume.js |
| encEdge | 19425 | 14 | — | 0260-volume.js |
| nearSimples | 19440 | 12 | — | 0260-volume.js |
| nearSimple | 19452 | 1 | — | 0260-volume.js |
| shiftSq | 19454 | 1 | — | 0260-volume.js |
| encValues | 19456 | 1 | — | 0260-volume.js |
| encRound | 19458 | 39 | — | 0260-volume.js |
| encRect | 19499 | 33 | — | 0260-volume.js |
| encSum | 19534 | 28 | — | 0260-volume.js |
| encNumeric | 19564 | 6 | — | 0260-volume.js |
| encText | 19571 | 12 | — | 0260-volume.js |
| encExpr | 19585 | 13 | — | 0260-volume.js |
| encIntegral | 19600 | 20 | — | 0260-volume.js |
| encRegion | 19623 | 34 | — | 0260-volume.js |
| computeEnclosed | 19658 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19748 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19749 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19762 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19774 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19795 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19797 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19897 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19970 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19987 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19987 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19989 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19997 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20012 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20020 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20026 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20061 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20071 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20083 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20167 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20173 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20182 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20261 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20263 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20272 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20297 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20328 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20394 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20414 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20427 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20438 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20439 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20445 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20503 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20504 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20504 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20505 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20506 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20507 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20508 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20545 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20559 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20560 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20566 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20590 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20599 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20634 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20641 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20644 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20651 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20669 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20676 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20704 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20711 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20716 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20717 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20907 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20920 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20970 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20978 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20994 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21028 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21046 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21047 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21054 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21060 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21072 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21077 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21092 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21111 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21132 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21182 | 10 | — | 0290-3d-plot-1.js |
| labText | 21193 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21196 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21197 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21208 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21223 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21228 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21247 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21262 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21291 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21293 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21295 | 1 | — | 0290-3d-plot-1.js |
| digits | 21297 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21307 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21311 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21318 | 29 | — | 0290-3d-plot-1.js |
| digText | 21348 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21357 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21359 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21361 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21365 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21377 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21457 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21466 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21482 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21489 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21662 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21689 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21718 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21739 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21751 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21764 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21777 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21835 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21838 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21867 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21945 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21976 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22017 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22062 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22069 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22075 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22084 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22089 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22095 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22096 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22097 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22101 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22102 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22103 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22111 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22163 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22187 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22244 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22274 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22307 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22331 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22338 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22397 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22404 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22615 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22634 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22677 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22680 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22681 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22683 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22687 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22693 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22808 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22857 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22877 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23012 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23025 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23082 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23203 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23368 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23411 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23612 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23633 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23635 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23646 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23665 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23696 | 1 | — | 0310-3d-plot-3.js |
| pp | 23698 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23701 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23708 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23718 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23725 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23763 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23803 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23811 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23818 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23848 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23850 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23857 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23874 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23888 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23963 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24078 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24148 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24177 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24230 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24255 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24314 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24326 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24578 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24582 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25369 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25382 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25403 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25434 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25654 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25655 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25657 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25666 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25667 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25669 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25672 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25673 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25679 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25690 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25691 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25704 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25737 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25751 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25771 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25794 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25818 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25838 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25855 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25860 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25866 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25880 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25881 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25898 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25924 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25935 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25959 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25972 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25999 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26542 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26548 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26552 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26553 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26554 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26560 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26579 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26637 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26641 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26647 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26655 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26668 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26873 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26930 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26933 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26936 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26937 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26938 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26964 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26971 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26983 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26992 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27012 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27035 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27041 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27045 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27064 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27102 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27146 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27180 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27182 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27183 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27189 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27191 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27203 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27216 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27228 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27239 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27258 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27271 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27293 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27300 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27312 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27317 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27362 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27390 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27405 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27453 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27701 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27726 | 14 | — | 0380-user-definitions.js |
| noteNames | 27741 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27760 | 8 | — | 0380-user-definitions.js |
| noArgument | 27769 | 1 | — | 0380-user-definitions.js |
| savedForm | 27771 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27776 | 30 | — | 0380-user-definitions.js |
| renameDef | 27810 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27821 | 5 | — | 0380-user-definitions.js |
| defsNow | 27827 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27833 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27849 | 1 | — | 0380-user-definitions.js |
| openDefs | 27850 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28005 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28013 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28032 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28060 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28070 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28071 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28080 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28091 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28101 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28145 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28166 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28178 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28191 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28204 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28205 | 28 | — | 0400-history-search-selection.js |
| selKey | 28238 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28239 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28263 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28288 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28296 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28325 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28333 | 12 | — | 0400-history-search-selection.js |
| selMore | 28345 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28418 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28423 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28435 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28436 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28452 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28461 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28491 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28505 | 7 | — | 0410-memory-keys.js |
| showMemory | 28512 | 10 | — | 0410-memory-keys.js |
| memOp | 28528 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28547 | 1 | — | 0410-memory-keys.js |
| memRecall | 28556 | 3 | — | 0410-memory-keys.js |
| memAdd | 28561 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28631 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28645 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28662 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28667 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28684 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28694 | 5 | — | 0420-what-is-new.js |
| CARDS | 28701 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28709 | 5 | — | 0420-what-is-new.js |
| closeNews | 28716 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28717 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28761 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28784 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28785 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28788 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28799 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28801 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 28829 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28835 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28843 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28848 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28857 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28907 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28909 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28925 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28935 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28945 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28953 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28955 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28976 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28998 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29016 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29025 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29042 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29045 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29051 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29060 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29070 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29081 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29106 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29110 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29117 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29138 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29139 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29153 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29159 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29165 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29180 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29284 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29291 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29319 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29325 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29334 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29341 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29348 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29350 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29356 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29361 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29366 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29367 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29368 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29377 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29382 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29393 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29400 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29424 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29427 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29444 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29475 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29485 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29490 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29493 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29496 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29500 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29511 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29530 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29752 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29769 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29771 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29779 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29783 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29790 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29799 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29806 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29813 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29836 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29837 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29841 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29853 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29867 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29929 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29962 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30049 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30062 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30099 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30101 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30103 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30106 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30113 | 1 | — | 0440-everyday-calculations.js |
| grown | 30116 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30118 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30197 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30199 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30238 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30245 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30247 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30248 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30250 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30250 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30252 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30254 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30257 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30261 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30261 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30263 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30264 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30265 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30267 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30269 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30282 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30286 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30287 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30291 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30350 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30360 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30370 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30468 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30542 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30591 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30668 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30712 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30722 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30782 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30789 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30791 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30811 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30812 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30813 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30815 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30818 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30819 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30865 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30880 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30884 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30890 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30896 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30943 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30959 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30961 | 5 | — | 0460-statistics-1.js |
| statNum | 30967 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30982 | 5 | — | 0460-statistics-1.js |
| statVal | 30991 | 4 | — | 0460-statistics-1.js |
| statPlain | 31003 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31014 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31026 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31038 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31051 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31058 | 4 | — | 0460-statistics-1.js |
| statMedian | 31068 | 1 | — | 0460-statistics-1.js |
| statSum | 31072 | 5 | — | 0460-statistics-1.js |
| statOne | 31078 | 17 | — | 0460-statistics-1.js |
| allSame | 31098 | 1 | — | 0460-statistics-1.js |
| statLine | 31101 | 17 | — | 0460-statistics-1.js |
| statR2 | 31120 | 10 | — | 0460-statistics-1.js |
| statModels | 31131 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31251 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31265 | 1 | — | 0460-statistics-1.js |
| notePut | 31266 | 1 | — | 0460-statistics-1.js |
| noteSum | 31267 | 1 | — | 0460-statistics-1.js |
| cellPut | 31270 | 1 | — | 0460-statistics-1.js |
| cellSum | 31271 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31272 | 21 | — | 0460-statistics-1.js |
| slipKey | 31321 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31323 | 155 | — | 0460-statistics-1.js |
| importDecode | 31493 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31511 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31532 | 7 | — | 0460-statistics-1.js |
| importParse | 31540 | 33 | — | 0460-statistics-1.js |
| importFailText | 31573 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31586 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31601 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31677 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31701 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31707 | 2 | — | 0460-statistics-1.js |
| noteWord | 31711 | 1 | — | 0460-statistics-1.js |
| noteUses | 31713 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31727 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32416 | 9 | — | 0470-statistics-2.js |
| DISTS | 32426 | 7 | — | 0470-statistics-2.js |
| distCheck | 32435 | 7 | — | 0470-statistics-2.js |
| distPdf | 32443 | 14 | — | 0470-statistics-2.js |
| distMoments | 32478 | 7 | — | 0470-statistics-2.js |
| distRange | 32485 | 8 | — | 0470-statistics-2.js |
| distExpr | 32499 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32516 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32559 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32587 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32603 | 8 | — | 0470-statistics-2.js |
| tickNum | 32611 | 1 | — | 0470-statistics-2.js |
| binStep | 32615 | 10 | — | 0470-statistics-2.js |
| statPoly | 32626 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32647 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32649 | 1 | — | 0470-statistics-2.js |
| statsNow | 32655 | 1 | — | 0470-statistics-2.js |
| statsWith | 32662 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32674 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32697 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32711 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33462 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33468 | 5 | — | 0470-statistics-2.js |
| unitKind | 33483 | 1 | — | 0470-statistics-2.js |
| convUnits | 33486 | 1 | — | 0470-statistics-2.js |
| unitShort | 33488 | 1 | — | 0470-statistics-2.js |
| unitName | 33490 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33492 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33493 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33495 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33497 | 4 | — | 0470-statistics-2.js |
| plainText | 33507 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33509 | 6 | — | 0470-statistics-2.js |
| currencySign | 33516 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33523 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33525 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33528 | 1 | — | 0470-statistics-2.js |
| unitParts | 33530 | 12 | — | 0470-statistics-2.js |
| unitWords | 33543 | 1 | — | 0470-statistics-2.js |
| unitFind | 33545 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33567 | 33 | — | 0470-statistics-2.js |
| openConverter | 33602 | 5 | — | 0470-statistics-2.js |
| convertPane | 33614 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33621 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34082 | 1 | — | 0480-tools-1.js |
| toolMatches | 34083 | 6 | — | 0480-tools-1.js |
| toolTexts | 34094 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34107 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34116 | 4 | — | 0480-tools-1.js |
| toolMoment | 34125 | 1 | — | 0480-tools-1.js |
| toolCopy | 34126 | 1 | — | 0480-tools-1.js |
| toolKeep | 34127 | 1 | — | 0480-tools-1.js |
| toolMemo | 34129 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34130 | 1 | — | 0480-tools-1.js |
| itApi | 34131 | 8 | — | 0480-tools-1.js |
| loadCAD | 34140 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34146 | 4 | — | 0480-tools-1.js |
| cadApi | 34150 | 12 | — | 0480-tools-1.js |
| openCAD | 34162 | 4 | — | 0480-tools-1.js |
| pickCad | 34168 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34193 | 8 | — | 0480-tools-1.js |
| cadArrived | 34201 | 26 | — | 0480-tools-1.js |
| loadAR | 34228 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34231 | 4 | — | 0480-tools-1.js |
| arApi | 34237 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34244 | 3 | — | 0480-tools-1.js |
| loadTech | 34250 | 4 | — | 0480-tools-1.js |
| jsonOf | 34254 | 1 | — | 0480-tools-1.js |
| techApi | 34255 | 23 | — | 0480-tools-1.js |
| openTech | 34278 | 3 | — | 0480-tools-1.js |
| openToolLine | 34282 | 1 | — | 0480-tools-1.js |
| itKindOf | 34287 | 17 | — | 0480-tools-1.js |
| itWork | 34304 | 4 | — | 0480-tools-1.js |
| itPreview | 34309 | 8 | — | 0480-tools-1.js |
| itCommit | 34318 | 13 | — | 0480-tools-1.js |
| updateItBand | 34334 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34350 | 3 | — | 0480-tools-1.js |
| useTool | 34353 | 11 | — | 0480-tools-1.js |
| toolRow | 34364 | 5 | — | 0480-tools-1.js |
| openTools | 34369 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34435 | 2 | — | 0480-tools-1.js |
| PV | 34438 | 23 | — | 0480-tools-1.js |
| PHYS | 34463 | 146 | — | 0480-tools-1.js |
| sigDigits | 34610 | 8 | — | 0480-tools-1.js |
| sigRound | 34622 | 16 | — | 0480-tools-1.js |
| unitShow | 34639 | 1 | — | 0480-tools-1.js |
| supNum | 34640 | 1 | — | 0480-tools-1.js |
| unitDim | 34643 | 8 | — | 0480-tools-1.js |
| closedExpr | 34654 | 1 | — | 0480-tools-1.js |
| physValue | 34655 | 16 | — | 0480-tools-1.js |
| physParse | 34672 | 6 | — | 0480-tools-1.js |
| physAsk | 34691 | 1 | — | 0480-tools-1.js |
| physGate | 34693 | 21 | — | 0480-tools-1.js |
| physSolve | 34714 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34766 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34963 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34964 | 1 | — | 0480-tools-1.js |
| prRng | 34967 | 5 | — | 0480-tools-1.js |
| prGcd | 34972 | 1 | — | 0480-tools-1.js |
| prQ | 34973 | 1 | — | 0480-tools-1.js |
| prQtext | 34974 | 1 | — | 0480-tools-1.js |
| prPoly | 34977 | 9 | — | 0480-tools-1.js |
| prMake | 34987 | 75 | — | 0480-tools-1.js |
| prSteps | 35063 | 1 | — | 0480-tools-1.js |
| prAsk | 35064 | 6 | — | 0480-tools-1.js |
| prAnswer | 35071 | 8 | — | 0480-tools-1.js |
| prParts | 35080 | 7 | — | 0480-tools-1.js |
| prJudge | 35088 | 23 | — | 0480-tools-1.js |
| prHint | 35112 | 11 | — | 0480-tools-1.js |
| prRedo | 35123 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35124 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35125 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35129 | 2 | — | 0480-tools-1.js |
| prIsIT | 35131 | 1 | — | 0480-tools-1.js |
| prSub | 35132 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35133 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35134 | 76 | — | 0480-tools-1.js |
| prAskIT | 35210 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35236 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35248 | 18 | — | 0480-tools-1.js |
| prHintIT | 35267 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35295 | 32 | — | 0480-tools-1.js |
| itGoName | 35443 | 6 | — | 0490-tools-2.js |
| itGo | 35449 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35454 | 23 | — | 0490-tools-2.js |
| openITIndex | 35477 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35491 | 13 | — | 0490-tools-2.js |
| prPrint | 35504 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35514 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35624 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35708 | 1 | — | 0490-tools-2.js |
| cardOf | 35717 | 1 | — | 0490-tools-2.js |
| levelName | 35718 | 1 | — | 0490-tools-2.js |
| openLearn | 35719 | 30 | — | 0490-tools-2.js |
| cardGraph | 35750 | 37 | — | 0490-tools-2.js |
| cardExample | 35791 | 18 | — | 0490-tools-2.js |
| cardSection | 35809 | 1 | — | 0490-tools-2.js |
| symLearned | 35826 | 1 | — | 0490-tools-2.js |
| symDictInto | 35827 | 25 | — | 0490-tools-2.js |
| symExample | 35856 | 7 | — | 0490-tools-2.js |
| symSlider | 35864 | 28 | — | 0490-tools-2.js |
| openSymCard | 35893 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35920 | 33 | — | 0490-tools-2.js |
| openCard | 35954 | 34 | — | 0490-tools-2.js |
| autoArgs | 35989 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35990 | 27 | — | 0490-tools-2.js |
| keyWhere | 36021 | 8 | — | 0490-tools-2.js |
| howShown | 36029 | 1 | — | 0490-tools-2.js |
| howGo | 36030 | 1 | — | 0490-tools-2.js |
| howRow | 36031 | 9 | — | 0490-tools-2.js |
| cardForLine | 36041 | 24 | — | 0490-tools-2.js |
| cardKeys | 36066 | 1 | — | 0490-tools-2.js |
| cardHow | 36071 | 7 | — | 0490-tools-2.js |
| lsE | 36079 | 1 | — | 0490-tools-2.js |
| lsS | 36080 | 1 | — | 0490-tools-2.js |
| ownText | 36082 | 1 | — | 0490-tools-2.js |
| lessonFill | 36093 | 10 | — | 0490-tools-2.js |
| prHow | 36105 | 1 | — | 0490-tools-2.js |
| unitSheet | 36108 | 10 | — | 0490-tools-2.js |
| newestLine | 36121 | 1 | — | 0490-tools-2.js |
| openToolId | 36122 | 1 | — | 0490-tools-2.js |
| open3dTry | 36123 | 7 | — | 0490-tools-2.js |
| needLine | 36130 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36131 | 36 | — | 0490-tools-2.js |
| openAppCard | 36167 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36186 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36191 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36199 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36211 | 8 | — | 0500-lists.js |
| openLists | 36219 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36243 | 2 | — | 0510-result-actions.js |
| copyActs | 36245 | 1 | — | 0510-result-actions.js |
| valueSheet | 36246 | 6 | — | 0510-result-actions.js |
| resultSheet | 36260 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36273 | 7 | — | 0510-result-actions.js |
| keepResult | 36288 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36298 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36474 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36682 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36724 | 1 | — | 0520-settings.js |
| updateChips | 36725 | 12 | — | 0520-settings.js |
| fitBar | 36745 | 6 | — | 0520-settings.js |
| fitEntry | 36770 | 27 | — | 0520-settings.js |
| fieldInSight | 36799 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36809 | 10 | — | 0520-settings.js |
| precisionOther | 36820 | 6 | — | 0520-settings.js |
| cycle | 36826 | 7 | — | 0520-settings.js |
| quickNow | 36837 | 1 | — | 0520-settings.js |
| quickSheet | 36838 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36860 | 6 | — | 0520-settings.js |
| saveSettings | 36871 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36889 | 5 | — | 0530-about.js |
| shareApp | 36895 | 6 | — | 0530-about.js |
| sendFeedback | 36903 | 9 | — | 0530-about.js |
| openAbout | 36912 | 51 | — | 0530-about.js |
| loadLicenses | 36964 | 10 | — | 0530-about.js |
| openLicenses | 36974 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37003 | 1 | — | 0540-pro.js |
| proPrompt | 37009 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37046 | 5 | — | 0540-pro.js |
| openTerms | 37054 | 1 | — | 0540-pro.js |
| cautionLine | 37060 | 4 | — | 0540-pro.js |
| joinSentences | 37065 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37070 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37082 | 1 | — | 0540-pro.js |
| PRO_LINE | 37084 | 24 | — | 0540-pro.js |
| PRO_INFO | 37109 | 32 | — | 0540-pro.js |
| proFeatures | 37145 | 7 | — | 0540-pro.js |
| proIco | 37175 | 6 | — | 0540-pro.js |
| freeFeatures | 37182 | 6 | — | 0540-pro.js |
| openPro | 37188 | 7 | — | 0540-pro.js |
| proStrip | 37199 | 18 | — | 0540-pro.js |
| fillPro | 37217 | 78 | — | 0540-pro.js |
| buyPro | 37295 | 4 | — | 0540-pro.js |
| restorePro | 37299 | 5 | — | 0540-pro.js |
| proChanged | 37305 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37321 | 30 | — | 0550-export.js |
| plainNumber | 37356 | 4 | — | 0550-export.js |
| clearHistImport | 37368 | 4 | histImport | 0550-export.js |
| importHistory | 37372 | 6 | histImport | 0550-export.js |
| csvContext | 37393 | 6 | — | 0550-export.js |
| readContext | 37399 | 13 | — | 0550-export.js |
| mapSnapshot | 37412 | 1 | — | 0550-export.js |
| fitFormOk | 37417 | 1 | — | 0550-export.js |
| histArith | 37418 | 1 | — | 0550-export.js |
| histValueOk | 37419 | 1 | — | 0550-export.js |
| saysExact | 37422 | 1 | — | 0550-export.js |
| keptValueOk | 37423 | 1 | — | 0550-export.js |
| histDec | 37431 | 1 | — | 0550-export.js |
| histKindCell | 37439 | 1 | — | 0550-export.js |
| histValueCell | 37447 | 1 | — | 0550-export.js |
| histSolFits | 37450 | 9 | — | 0550-export.js |
| histValueFits | 37462 | 21 | — | 0550-export.js |
| histToolFromFile | 37487 | 15 | — | 0550-export.js |
| exprForm | 37506 | 1 | — | 0550-export.js |
| histKeyExpr | 37507 | 1 | — | 0550-export.js |
| histFromComma | 37509 | 7 | — | 0550-export.js |
| histFromFile | 37520 | 6 | — | 0550-export.js |
| histExprFromFile | 37529 | 4 | — | 0550-export.js |
| histMinute | 37535 | 1 | — | 0550-export.js |
| histFileSame | 37548 | 23 | — | 0550-export.js |
| histAnswerKey | 37574 | 6 | — | 0550-export.js |
| histSameLine | 37583 | 2 | — | 0550-export.js |
| renumberRead | 37589 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37604 | 6 | — | 0550-export.js |
| parseHistoryFile | 37611 | 94 | — | 0550-export.js |
| histCsvKey | 37730 | 1 | — | 0550-export.js |
| readHistoryFile | 37739 | 85 | histPinned | 0550-export.js |
| historyFileText | 37828 | 1 | — | 0550-export.js |
| exportHistory | 37831 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37855 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37860 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37868 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37878 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37884 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37893 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37911 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37941 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37964 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 37976 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 37987 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38025 | 7 | — | 0570-back-pause.js |
| resetKeys | 38036 | 5 | — | 0570-back-pause.js |
| resetSheet | 38041 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38066 | 12 | — | 0570-back-pause.js |
| undoReady | 38080 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38084 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38086 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38089 | 7 | — | 0570-back-pause.js |
| resetAll | 38096 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38126 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38135 | 23 | — | 0570-back-pause.js |
| defsOf | 38158 | 1 | — | 0570-back-pause.js |
| namesGone | 38160 | 10 | — | 0570-back-pause.js |
| putBackLater | 38173 | 7 | — | 0570-back-pause.js |
| lostSheet | 38182 | 10 | — | 0570-back-pause.js |
| resetUndo | 38192 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38253 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38262 | 4 | — | 0570-back-pause.js |
| plainObj | 38266 | 1 | — | 0570-back-pause.js |
| keptInner | 38268 | 1 | — | 0570-back-pause.js |
| nameOk | 38270 | 1 | — | 0570-back-pause.js |
| textOk | 38271 | 1 | — | 0570-back-pause.js |
| defVarOk | 38272 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38273 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38276 | 2 | — | 0570-back-pause.js |
| backupValue | 38279 | 57 | — | 0570-back-pause.js |
| backupCheck | 38339 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38388 | 4 | — | 0570-back-pause.js |
| utf8Size | 38413 | 10 | — | 0570-back-pause.js |
| megabytes | 38423 | 1 | — | 0570-back-pause.js |
| groupedInt | 38424 | 1 | — | 0570-back-pause.js |
| backupOver | 38426 | 35 | — | 0570-back-pause.js |
| backupData | 38462 | 24 | — | 0570-back-pause.js |
| backupExport | 38486 | 31 | — | 0570-back-pause.js |
| backupSaved | 38518 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38532 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38550 | 13 | — | 0570-back-pause.js |
| backupArrived | 38564 | 7 | — | 0570-back-pause.js |
| backupSheet | 38572 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38602 | 1 | — | 0570-back-pause.js |
| defineEach | 38604 | 13 | — | 0570-back-pause.js |
| backupApply | 38617 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38668 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38669 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38702 | 3 | — | 0580-boot.js |
| activeSkin | 38705 | 1 | — | 0580-boot.js |
| skinFace | 38707 | 6 | — | 0580-boot.js |
| openSettingAt | 38714 | 8 | — | 0580-boot.js |
| openThemes | 38723 | 5 | — | 0580-boot.js |
| closeSkinTip | 38733 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38734 | 21 | skinTip | 0580-boot.js |
| tellBars | 38758 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38768 | 7 | — | 0580-boot.js |
| addKeyHint | 38776 | 4 | — | 0580-boot.js |
| syncKeyHints | 38780 | 6 | — | 0580-boot.js |
| fitKeyHints | 38788 | 13 | — | 0580-boot.js |
| applyTheme | 38802 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38833 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38858 | 19 | — | 0580-boot.js |
| chooseLanguage | 38880 | 5 | — | 0580-boot.js |
| langAutoLabel | 38886 | 5 | — | 0580-boot.js |
| langAutoNote | 38891 | 1 | — | 0580-boot.js |
| setLanguage | 38892 | 25 | — | 0580-boot.js |
| boot | 38941 | 29 | — | 0580-boot.js |
| startupMark | 38975 | 8 | — | 0580-boot.js |
| startEngine | 38983 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
