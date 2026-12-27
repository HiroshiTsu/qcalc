# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,022、ページの関数の一番上の関数 1,785、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24573 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32687 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31703 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25990 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5708 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33597 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24317 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27444 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29510 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14656 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36450 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18019 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26659 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23402 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9662 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20708 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34742 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22395 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21480 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18242 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23194 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12095 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31299 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27841 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18806 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34439 | 146 | tools | 0480-tools-1.js |
| revShells | 17498 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17762 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5020 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15360 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12264 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1862 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2857 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1684 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11404 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1869 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2362 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28022 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8778 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2824 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28135 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31575 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1866 | 57 | 2 | keepLine, releaseKept |
| histSel | 1844 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1871 | 8 | 2 | liveCell, liveCellOff |
| page | 2153 | 8 | 2 | setPage, settingsChanged |
| sugData | 13406 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1846 | 5 | 2 | memAdd, memOp |
| backupTip | 38643 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1844 | 4 | 2 | closeNews, showNews |
| fromBand | 1872 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5637 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5637 | 3 | 2 | commit, commitWork |
| skinTip | 38708 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1844 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1871 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1942 | 2 | 2 | autoFold, foldKeys |
| refitT | 849 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 933 | 1 | 2 | openSettings, saveSettings |
| livePending | 1870 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3577 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5637 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12753 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13406 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37341 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 37951 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 28932 | 4 | 1 | digitsMark |
| histReveal | 1875 | 3 | 1 | revealHistLine |
| pinch | 2002 | 3 | 1 | bindPinch |
| engineName | 36855 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1870 | 2 | 1 | showPreview |
| progEl | 2534 | 2 | 1 | progBand |
| rpnEl | 2734 | 2 | 1 | rpnPaint |
| previewTimer | 3577 | 2 | 1 | exprChanged |
| busyTimer | 5637 | 2 | 1 | commitWork |
| flashTimer | 6001 | 2 | 1 | flashRecorded |
| iRad | 15766 | 2 | 1 | computeCurveSolid |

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
| showUnitLine | 5487 | 25 | — | 0100-giac-1.js |
| showPreview | 5520 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5532 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5533 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5534 | 39 | — | 0100-giac-1.js |
| inchHint | 5576 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5590 | 1 | — | 0100-giac-1.js |
| symbolNote | 5593 | 21 | — | 0100-giac-1.js |
| inNote | 5615 | 4 | — | 0100-giac-1.js |
| inchNote | 5619 | 10 | — | 0100-giac-1.js |
| cutMessage | 5630 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5652 | 1 | — | 0100-giac-1.js |
| fieldStep | 5653 | 1 | — | 0100-giac-1.js |
| later | 5654 | 1 | — | 0100-giac-1.js |
| waits | 5655 | 1 | — | 0100-giac-1.js |
| commit | 5676 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5695 | 7 | — | 0100-giac-1.js |
| exactCame | 5705 | 3 | — | 0100-giac-1.js |
| commitWork | 5708 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5993 | 1 | — | 0100-giac-1.js |
| keptStale | 5994 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5998 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6002 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6012 | 12 | — | 0100-giac-1.js |
| keepLine | 6024 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6065 | 20 | — | 0100-giac-1.js |
| releaseKept | 6087 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6119 | 1 | — | 0100-giac-1.js |
| keptCut | 6126 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6177 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6202 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6234 | 16 | — | 0100-giac-1.js |
| definitionMade | 6250 | 27 | — | 0100-giac-1.js |
| setInput | 6277 | 12 | — | 0100-giac-1.js |
| hasAns | 6295 | 1 | — | 0110-giac-2.js |
| ansResolved | 6296 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6317 | 7 | — | 0110-giac-2.js |
| announce | 6349 | 7 | — | 0110-giac-2.js |
| formBoxes | 6382 | 1 | — | 0110-giac-2.js |
| cfRow | 6384 | 1 | — | 0110-giac-2.js |
| cfCol | 6385 | 1 | — | 0110-giac-2.js |
| cfOp | 6386 | 1 | — | 0110-giac-2.js |
| cfBig | 6387 | 1 | — | 0110-giac-2.js |
| cfT | 6388 | 1 | — | 0110-giac-2.js |
| cfLbl | 6389 | 1 | — | 0110-giac-2.js |
| textWidth | 6489 | 1 | — | 0110-giac-2.js |
| cfTeX | 6491 | 1 | — | 0110-giac-2.js |
| renderTeX | 6492 | 4 | — | 0110-giac-2.js |
| scanBox | 6500 | 11 | — | 0110-giac-2.js |
| boxText | 6512 | 5 | — | 0110-giac-2.js |
| asUnknown | 6520 | 5 | — | 0110-giac-2.js |
| formUnknown | 6528 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6530 | 9 | — | 0110-giac-2.js |
| formVar | 6540 | 5 | — | 0110-giac-2.js |
| formValue | 6545 | 10 | — | 0110-giac-2.js |
| eqNames | 6556 | 4 | — | 0110-giac-2.js |
| countEq | 6560 | 1 | — | 0110-giac-2.js |
| formProblems | 6562 | 36 | — | 0110-giac-2.js |
| formMissing | 6599 | 9 | — | 0110-giac-2.js |
| openForm | 6609 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6732 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6794 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6818 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6868 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6872 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6907 | 7 | — | 0110-giac-2.js |
| showCellPos | 6914 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6919 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6948 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6958 | 1 | — | 0110-giac-2.js |
| buildEquations | 6959 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6993 | 2 | — | 0110-giac-2.js |
| removeEquation | 6995 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7006 | 6 | — | 0110-giac-2.js |
| eqSide | 7013 | 5 | — | 0110-giac-2.js |
| solveExpr | 7018 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7032 | 4 | — | 0110-giac-2.js |
| closeForm | 7036 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7048 | 4 | — | 0110-giac-2.js |
| focusBox | 7055 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7064 | 11 | — | 0110-giac-2.js |
| formEnter | 7078 | 17 | — | 0110-giac-2.js |
| formChanged | 7095 | 68 | — | 0110-giac-2.js |
| revealResult | 7167 | 14 | — | 0110-giac-2.js |
| formInsert | 7182 | 17 | — | 0110-giac-2.js |
| formCalculate | 7199 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7232 | 8 | — | 0110-giac-2.js |
| formRestore | 7240 | 8 | — | 0110-giac-2.js |
| formRemember | 7249 | 19 | — | 0110-giac-2.js |
| keepDraft | 7271 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7276 | 5 | — | 0110-giac-2.js |
| formStep | 7282 | 14 | — | 0110-giac-2.js |
| formClear | 7296 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7307 | 23 | — | 0110-giac-2.js |
| matrixCells | 7331 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7341 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7354 | 8 | — | 0110-giac-2.js |
| tableIn | 7371 | 18 | — | 0110-giac-2.js |
| splitRow | 7389 | 1 | — | 0110-giac-2.js |
| pasteValue | 7405 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7413 | 10 | — | 0110-giac-2.js |
| pastedValues | 7424 | 7 | — | 0110-giac-2.js |
| pastedCells | 7432 | 8 | — | 0110-giac-2.js |
| pasteText | 7442 | 6 | — | 0110-giac-2.js |
| clipApi | 7451 | 1 | — | 0110-giac-2.js |
| clipShow | 7454 | 4 | — | 0110-giac-2.js |
| clipLook | 7458 | 8 | — | 0110-giac-2.js |
| clipPaste | 7466 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7479 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7548 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7557 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7586 | 27 | — | 0110-giac-2.js |
| parseBlock | 7614 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7628 | 21 | — | 0110-giac-2.js |
| formPaste | 7649 | 28 | — | 0110-giac-2.js |
| splitTop | 7679 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7690 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7733 | 9 | — | 0110-giac-2.js |
| hasX | 7748 | 1 | — | 0110-giac-2.js |
| r6 | 7749 | 1 | — | 0110-giac-2.js |
| eqVars | 7750 | 4 | — | 0110-giac-2.js |
| formGraphable | 7754 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7774 | 12 | — | 0110-giac-2.js |
| around | 7786 | 1 | — | 0110-giac-2.js |
| pairText | 7787 | 1 | — | 0110-giac-2.js |
| formGraph | 7788 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7872 | 11 | — | 0120-giac-3.js |
| plotSystem | 7884 | 15 | — | 0120-giac-3.js |
| matrixRows | 7910 | 15 | — | 0120-giac-3.js |
| graphRoute | 7925 | 39 | — | 0120-giac-3.js |
| graphOf | 7964 | 23 | — | 0120-giac-3.js |
| graphLabel | 7988 | 2 | — | 0120-giac-3.js |
| plottable | 7995 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8004 | 1 | — | 0120-giac-3.js |
| beforeClose | 8006 | 4 | — | 0120-giac-3.js |
| selectBox | 8012 | 17 | — | 0120-giac-3.js |
| firstPart | 8031 | 1 | — | 0120-giac-3.js |
| referenceParts | 8045 | 1 | — | 0120-giac-3.js |
| referenceText | 8046 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8047 | 1 | — | 0120-giac-3.js |
| lineRefs | 8049 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8050 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8077 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8099 | 1 | — | 0120-giac-3.js |
| asValue | 8102 | 1 | — | 0120-giac-3.js |
| refsPut | 8104 | 23 | — | 0120-giac-3.js |
| putAns | 8133 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8144 | 1 | — | 0120-giac-3.js |
| isOwnName | 8155 | 1 | — | 0120-giac-3.js |
| ansApart | 8156 | 1 | — | 0120-giac-3.js |
| ansFixed | 8157 | 12 | — | 0120-giac-3.js |
| ansNot | 8169 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8183 | 1 | — | 0120-giac-3.js |
| hasConstant | 8216 | 4 | — | 0120-giac-3.js |
| rowValue | 8221 | 9 | — | 0120-giac-3.js |
| insertText | 8234 | 1 | — | 0120-giac-3.js |
| wrapValue | 8235 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8238 | 7 | — | 0120-giac-3.js |
| roundHowText | 8246 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8252 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8258 | 1 | — | 0120-giac-3.js |
| sureZeros | 8263 | 5 | — | 0120-giac-3.js |
| farFrom | 8269 | 8 | — | 0120-giac-3.js |
| halfUlp | 8278 | 1 | — | 0120-giac-3.js |
| keptValue | 8286 | 10 | — | 0120-giac-3.js |
| applyUnc | 8298 | 1 | — | 0120-giac-3.js |
| settlePM | 8303 | 1 | — | 0120-giac-3.js |
| settleUnc | 8308 | 23 | — | 0120-giac-3.js |
| pmRight | 8348 | 1 | — | 0120-giac-3.js |
| lossKind | 8349 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8364 | 1 | — | 0120-giac-3.js |
| lossFound | 8368 | 18 | — | 0120-giac-3.js |
| settleLoss | 8388 | 35 | — | 0120-giac-3.js |
| lossPreview | 8425 | 6 | — | 0120-giac-3.js |
| decParts | 8433 | 1 | — | 0120-giac-3.js |
| sigDigits | 8435 | 1 | — | 0120-giac-3.js |
| roundSig | 8437 | 1 | — | 0120-giac-3.js |
| decAgree | 8439 | 1 | — | 0120-giac-3.js |
| curPrecision | 8441 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8445 | 1 | — | 0120-giac-3.js |
| ansBack | 8461 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8479 | 1 | — | 0120-giac-3.js |
| bigGet | 8485 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8488 | 1 | — | 0120-giac-3.js |
| bigTried | 8489 | 1 | — | 0120-giac-3.js |
| hpGet | 8490 | 1 | — | 0120-giac-3.js |
| selUnc | 8494 | 5 | — | 0120-giac-3.js |
| lineUsable | 8500 | 1 | — | 0120-giac-3.js |
| refApprox | 8502 | 7 | — | 0120-giac-3.js |
| refineRefs | 8513 | 36 | — | 0120-giac-3.js |
| askExact | 8559 | 8 | — | 0120-giac-3.js |
| askValue | 8567 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8577 | 23 | — | 0120-giac-3.js |
| knowSure | 8602 | 26 | — | 0120-giac-3.js |
| sureRefs | 8629 | 6 | — | 0120-giac-3.js |
| lineAgain | 8640 | 1 | — | 0120-giac-3.js |
| ungrouped | 8641 | 1 | — | 0120-giac-3.js |
| bigExact | 8642 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8683 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8695 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8701 | 4 | — | 0120-giac-3.js |
| insertResult | 8706 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8745 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8754 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8756 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8762 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8763 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8771 | 1 | — | 0120-giac-3.js |
| renderHistory | 8779 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8818 | 4 | — | 0120-giac-3.js |
| drawOlder | 8822 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8837 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8841 | 12 | — | 0120-giac-3.js |
| historyItem | 8854 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8917 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8943 | 16 | — | 0120-giac-3.js |
| oneItems | 8966 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8967 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8968 | 11 | — | 0120-giac-3.js |
| oneLines | 8979 | 14 | — | 0120-giac-3.js |
| edgeFade | 8995 | 6 | — | 0120-giac-3.js |
| fadeSel | 9005 | 1 | — | 0120-giac-3.js |
| fadesIn | 9006 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9019 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9031 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9062 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9114 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9115 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9123 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9158 | 1 | — | 0120-giac-3.js |
| historyMenu | 9159 | 93 | — | 0120-giac-3.js |
| functionOfX | 9255 | 8 | — | 0120-giac-3.js |
| outerParens | 9264 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9283 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9342 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9352 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9362 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9375 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9380 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9392 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9394 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9407 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9410 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9430 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9436 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9437 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9444 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9474 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9475 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9479 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9497 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9615 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9662 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9853 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9915 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9950 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9971 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11085 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11099 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11102 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11108 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11109 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11126 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11130 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11131 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11143 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11153 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11215 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11255 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11388 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11430 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11437 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11438 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11450 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11451 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11452 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11453 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11459 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11485 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11499 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11506 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11522 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11590 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11632 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11641 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11650 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11659 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11669 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11685 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11693 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11699 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11715 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11720 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11732 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11733 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11735 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11738 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11744 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11757 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11758 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11760 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11767 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11785 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11796 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11801 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11815 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11831 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11838 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11846 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11847 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11896 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11898 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11945 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11963 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11971 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11992 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11993 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 12006 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12022 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12056 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12070 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12077 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12078 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12090 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12095 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12256 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12266 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12284 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12293 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12314 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12320 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12341 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12347 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12357 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12372 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12404 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12409 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12448 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12478 | 4 | — | 0150-a-line-of-the.js |
| layers | 12482 | 17 | — | 0150-a-line-of-the.js |
| panel | 12501 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12546 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12621 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12629 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12646 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12697 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12727 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12754 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12759 | 14 | — | 0160-examples.js |
| runStarter | 12773 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12783 | 1 | — | 0160-examples.js |
| useExample | 12925 | 4 | — | 0160-examples.js |
| openExamples | 12929 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12965 | 8 | — | 0170-catalogs.js |
| readCatalog | 12973 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13027 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13035 | 7 | — | 0170-catalogs.js |
| catName | 13083 | 1 | — | 0170-catalogs.js |
| openCatalog | 13245 | 68 | — | 0170-catalogs.js |
| localName | 13318 | 8 | — | 0170-catalogs.js |
| catalogRow | 13326 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13366 | 6 | — | 0170-catalogs.js |
| argSep | 13374 | 1 | — | 0170-catalogs.js |
| syntaxText | 13375 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13386 | 4 | — | 0170-catalogs.js |
| useItem | 13390 | 5 | — | 0170-catalogs.js |
| unitText | 13433 | 5 | — | 0170-catalogs.js |
| loadSugData | 13438 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13445 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13473 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13489 | 15 | — | 0170-catalogs.js |
| unitsIn | 13506 | 14 | — | 0170-catalogs.js |
| unitNote | 13520 | 1 | — | 0170-catalogs.js |
| conversionChips | 13550 | 13 | — | 0170-catalogs.js |
| nameChips | 13565 | 40 | — | 0170-catalogs.js |
| unitCategory | 13606 | 4 | — | 0170-catalogs.js |
| showSuggest | 13610 | 11 | — | 0170-catalogs.js |
| applySuggest | 13622 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13649 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13691 | 62 | — | 0170-catalogs.js |
| argContext | 13759 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13777 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13814 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13846 | 1 | — | 0180-plot.js |
| topParts | 13848 | 12 | — | 0180-plot.js |
| topEquals | 13861 | 9 | — | 0180-plot.js |
| polarText | 13871 | 1 | — | 0180-plot.js |
| lineItems | 13873 | 28 | — | 0180-plot.js |
| equal2dKey | 13905 | 1 | — | 0180-plot.js |
| equal2dFor | 13906 | 9 | — | 0180-plot.js |
| plotItems | 13915 | 7 | — | 0180-plot.js |
| itemDefines | 13925 | 1 | — | 0180-plot.js |
| boxKind | 13940 | 1 | — | 0180-plot.js |
| tRange | 13942 | 1 | — | 0180-plot.js |
| sampleCurve | 13944 | 28 | — | 0180-plot.js |
| marchCells | 13974 | 48 | — | 0180-plot.js |
| gridAxis | 14022 | 1 | — | 0180-plot.js |
| computeImplicit | 14024 | 50 | — | 0180-plot.js |
| implicitWindow | 14075 | 8 | — | 0180-plot.js |
| shownExpr | 14086 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14098 | 1 | — | 0190-sliders.js |
| fkLetters | 14101 | 4 | — | 0190-sliders.js |
| sliderLetters | 14105 | 10 | — | 0190-sliders.js |
| withSliders | 14116 | 4 | — | 0190-sliders.js |
| sliderOf | 14123 | 9 | — | 0190-sliders.js |
| sliderSet | 14132 | 5 | — | 0190-sliders.js |
| sliderValues | 14137 | 5 | — | 0190-sliders.js |
| sliderShown | 14142 | 1 | — | 0190-sliders.js |
| sliderBox | 14145 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14273 | 22 | — | 0190-sliders.js |
| sliderGif | 14297 | 39 | — | 0190-sliders.js |
| frameWithBand | 14337 | 12 | — | 0190-sliders.js |
| closedCurve | 14351 | 6 | — | 0190-sliders.js |
| selfCrossings | 14363 | 35 | — | 0190-sliders.js |
| crossesItself | 14398 | 40 | — | 0190-sliders.js |
| polarCover | 14447 | 42 | — | 0190-sliders.js |
| overlapShare | 14489 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14529 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14560 | 1 | — | 0190-sliders.js |
| curveValue | 14561 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14582 | 23 | — | 0190-sliders.js |
| computeCurves | 14605 | 12 | — | 0190-sliders.js |
| curvesBox | 14618 | 8 | — | 0190-sliders.js |
| drawCurves | 14626 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14646 | 10 | — | 0190-sliders.js |
| openPlot | 14656 | 213 | — | 0190-sliders.js |
| openPlotWith | 14877 | 30 | — | 0190-sliders.js |
| askEngine | 14912 | 4 | — | 0190-sliders.js |
| askNumber | 14921 | 4 | — | 0190-sliders.js |
| askText | 14927 | 1 | — | 0190-sliders.js |
| withoutC | 14931 | 8 | — | 0190-sliders.js |
| applyPending | 14940 | 45 | — | 0190-sliders.js |
| compute | 14985 | 98 | — | 0190-sliders.js |
| autoView | 15083 | 50 | — | 0190-sliders.js |
| ctlRoom | 15134 | 4 | — | 0190-sliders.js |
| withoutRoom | 15139 | 5 | — | 0190-sliders.js |
| gifRoom | 15145 | 5 | — | 0190-sliders.js |
| niceStep | 15150 | 6 | — | 0190-sliders.js |
| fmt | 15157 | 7 | — | 0190-sliders.js |
| gridValues | 15166 | 8 | — | 0190-sliders.js |
| viewOk | 15175 | 4 | — | 0190-sliders.js |
| draw | 15179 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15290 | 27 | — | 0190-sliders.js |
| shortValue | 15319 | 10 | — | 0190-sliders.js |
| zoom | 15329 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15360 | 134 | — | 0190-sliders.js |
| showPoint | 15494 | 22 | — | 0190-sliders.js |
| setItems | 15517 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15549 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15597 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15598 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15603 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15619 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15623 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15624 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15639 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15668 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15678 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15703 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15764 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15769 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15770 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15772 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15776 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15787 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15798 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15808 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15834 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15852 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15876 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15888 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15897 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15900 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15902 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15910 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15930 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15953 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15961 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15963 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15977 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16003 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16005 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16011 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16026 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16034 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16036 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16056 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16079 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16085 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16092 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16114 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16145 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16151 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16161 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16193 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16213 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16215 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16225 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16243 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16251 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16258 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16275 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16287 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16300 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16302 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16307 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16313 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16314 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16316 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16317 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16324 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16334 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16342 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16394 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16399 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16407 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16422 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16454 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16523 | 65 | — | 0230-area.js |
| syncAreaBox | 16589 | 8 | — | 0230-area.js |
| setAreaOpen | 16599 | 11 | — | 0230-area.js |
| revToggled | 16612 | 11 | — | 0230-area.js |
| revFailed | 16631 | 6 | — | 0230-area.js |
| revLit | 16637 | 1 | — | 0230-area.js |
| revTo3d | 16638 | 25 | — | 0230-area.js |
| revHint | 16665 | 13 | — | 0230-area.js |
| revReady | 16680 | 7 | — | 0230-area.js |
| buildShapes | 16691 | 27 | — | 0230-area.js |
| buildShapes2d | 16718 | 1 | — | 0230-area.js |
| drawShape2d | 16721 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16733 | 23 | — | 0230-area.js |
| areaG | 16756 | 1 | — | 0230-area.js |
| areaTyped | 16760 | 1 | — | 0230-area.js |
| areaPairChanged | 16761 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16833 | 16 | — | 0230-area.js |
| findCrossings | 16853 | 44 | — | 0230-area.js |
| crossingsOver | 16900 | 12 | — | 0230-area.js |
| niceNumber | 16914 | 14 | — | 0230-area.js |
| short | 16928 | 1 | — | 0230-area.js |
| splitRoots | 16930 | 8 | — | 0230-area.js |
| computeArea | 16941 | 12 | — | 0230-area.js |
| areaNotDrawn | 16954 | 10 | — | 0230-area.js |
| areaKey | 16965 | 4 | — | 0230-area.js |
| showAreaMode | 16969 | 7 | — | 0230-area.js |
| setAreaMode | 16976 | 11 | — | 0230-area.js |
| revealArea | 16988 | 9 | — | 0230-area.js |
| computeAreaOnly | 16998 | 95 | — | 0230-area.js |
| seriesY | 17095 | 11 | — | 0230-area.js |
| drawArea | 17106 | 88 | — | 0230-area.js |
| fmtK | 17195 | 5 | — | 0230-area.js |
| revState | 17201 | 4 | — | 0230-area.js |
| revUndoable | 17205 | 12 | — | 0230-area.js |
| revRestore | 17217 | 7 | — | 0230-area.js |
| revOpen | 17225 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17244 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17245 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17247 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17252 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17264 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17267 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17280 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17295 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17344 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17351 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17358 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17369 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17392 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17413 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17427 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17437 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17441 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17496 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17498 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17644 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17671 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17762 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17908 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17940 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17953 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17969 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17970 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17972 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17984 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17997 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18004 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18008 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18019 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18225 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18242 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18408 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18426 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18429 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18453 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18473 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18480 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18505 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18518 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18584 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18697 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18732 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18745 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18775 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18797 | 1 | — | 0260-volume.js |
| shapeTo3d | 18799 | 7 | — | 0260-volume.js |
| buildVolume3d | 18806 | 146 | — | 0260-volume.js |
| volumeAuto | 18954 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18966 | 7 | — | 0260-volume.js |
| drawSphere | 18975 | 26 | — | 0260-volume.js |
| clearVolume | 19002 | 8 | — | 0260-volume.js |
| setVolumeShade | 19012 | 15 | — | 0260-volume.js |
| solidNow | 19035 | 7 | — | 0260-volume.js |
| showSolidValues | 19042 | 17 | — | 0260-volume.js |
| solidRefresh | 19060 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19065 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19072 | 30 | — | 0260-volume.js |
| volumeSetup | 19103 | 10 | — | 0260-volume.js |
| realRegion | 19123 | 10 | — | 0260-volume.js |
| findRealRegion | 19133 | 58 | — | 0260-volume.js |
| signChanges | 19192 | 9 | — | 0260-volume.js |
| polar | 19201 | 1 | — | 0260-volume.js |
| regionExpr | 19204 | 6 | — | 0260-volume.js |
| regionNumeric | 19212 | 10 | — | 0260-volume.js |
| regionDigits | 19223 | 1 | — | 0260-volume.js |
| regionExact | 19229 | 1 | — | 0260-volume.js |
| regionIntegral | 19232 | 8 | — | 0260-volume.js |
| aboutValue | 19241 | 1 | — | 0260-volume.js |
| computeVolume | 19244 | 32 | — | 0260-volume.js |
| encOffer | 19279 | 9 | — | 0260-volume.js |
| computeSurface | 19290 | 71 | — | 0260-volume.js |
| encD | 19384 | 1 | — | 0260-volume.js |
| encGrid | 19386 | 5 | — | 0260-volume.js |
| encParts | 19392 | 22 | — | 0260-volume.js |
| encEdge | 19416 | 14 | — | 0260-volume.js |
| nearSimples | 19431 | 12 | — | 0260-volume.js |
| nearSimple | 19443 | 1 | — | 0260-volume.js |
| shiftSq | 19445 | 1 | — | 0260-volume.js |
| encValues | 19447 | 1 | — | 0260-volume.js |
| encRound | 19449 | 39 | — | 0260-volume.js |
| encRect | 19490 | 33 | — | 0260-volume.js |
| encSum | 19525 | 28 | — | 0260-volume.js |
| encNumeric | 19555 | 6 | — | 0260-volume.js |
| encText | 19562 | 12 | — | 0260-volume.js |
| encExpr | 19576 | 13 | — | 0260-volume.js |
| encIntegral | 19591 | 20 | — | 0260-volume.js |
| encRegion | 19614 | 34 | — | 0260-volume.js |
| computeEnclosed | 19649 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19739 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19740 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19753 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19765 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19786 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19788 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19888 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19961 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19978 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19978 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19980 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19988 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20003 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20011 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20017 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20052 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20062 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20074 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20158 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20164 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20173 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20252 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20254 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20263 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20288 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20319 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20385 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20405 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20418 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20429 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20430 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20436 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20494 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20495 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20495 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20496 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20497 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20498 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20499 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20536 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20550 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20551 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20557 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20581 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20590 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20625 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20632 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20635 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20642 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20660 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20667 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20695 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20702 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20707 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20708 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20898 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20911 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20961 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20969 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20985 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21019 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21037 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21038 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21045 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21051 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21063 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21068 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21083 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21102 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21123 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21173 | 10 | — | 0290-3d-plot-1.js |
| labText | 21184 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21187 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21188 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21199 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21214 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21219 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21238 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21253 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21282 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21284 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21286 | 1 | — | 0290-3d-plot-1.js |
| digits | 21288 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21298 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21302 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21309 | 29 | — | 0290-3d-plot-1.js |
| digText | 21339 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21348 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21350 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21352 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21356 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21368 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21448 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21457 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21473 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21480 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21653 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21680 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21709 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21730 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21742 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21755 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21768 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21826 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21829 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21858 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21936 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21967 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22008 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22053 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22060 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22066 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22075 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22080 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22086 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22087 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22088 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22092 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22093 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22094 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22102 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22154 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22178 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22235 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22265 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22298 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22322 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22329 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22388 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22395 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22606 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22625 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22668 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22671 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22672 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22674 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22678 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22684 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22799 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22848 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22868 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23003 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23016 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23073 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23194 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23359 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23402 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23603 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23624 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23626 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23637 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23656 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23687 | 1 | — | 0310-3d-plot-3.js |
| pp | 23689 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23692 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23699 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23709 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23716 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23754 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23794 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23802 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23809 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23839 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23841 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23848 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23865 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23879 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23954 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24069 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24139 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24168 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24221 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24246 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24305 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24317 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24569 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24573 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25360 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25373 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25394 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25425 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25645 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25646 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25648 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25657 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25658 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25660 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25663 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25664 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25670 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25681 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25682 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25695 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25728 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25742 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25762 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25785 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25809 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25829 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25846 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25851 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25857 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25871 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25872 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25889 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25915 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25926 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25950 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25963 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25990 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26533 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26539 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26543 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26544 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26545 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26551 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26570 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26628 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26632 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26638 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26646 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26659 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26864 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26921 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26924 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26927 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26928 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26929 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26955 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26962 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26974 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26983 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27003 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27026 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27032 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27036 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27055 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27093 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27137 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27171 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27173 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27174 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27180 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27182 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27194 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27207 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27219 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27230 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27249 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27262 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27284 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27291 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27303 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27308 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27353 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27381 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27396 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27444 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27692 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27717 | 14 | — | 0380-user-definitions.js |
| noteNames | 27732 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27751 | 8 | — | 0380-user-definitions.js |
| noArgument | 27760 | 1 | — | 0380-user-definitions.js |
| savedForm | 27762 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27767 | 30 | — | 0380-user-definitions.js |
| renameDef | 27801 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27812 | 5 | — | 0380-user-definitions.js |
| defsNow | 27818 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27824 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27840 | 1 | — | 0380-user-definitions.js |
| openDefs | 27841 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27996 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28004 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28023 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28051 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28061 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28062 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28071 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28082 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28092 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28136 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28157 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28169 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28182 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28195 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28196 | 28 | — | 0400-history-search-selection.js |
| selKey | 28229 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28230 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28254 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28279 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28287 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28316 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28324 | 12 | — | 0400-history-search-selection.js |
| selMore | 28336 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28409 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28414 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28426 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28427 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28443 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28452 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28482 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28496 | 7 | — | 0410-memory-keys.js |
| showMemory | 28503 | 10 | — | 0410-memory-keys.js |
| memOp | 28519 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28538 | 1 | — | 0410-memory-keys.js |
| memRecall | 28547 | 3 | — | 0410-memory-keys.js |
| memAdd | 28552 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28622 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28636 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28653 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28658 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28675 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28685 | 5 | — | 0420-what-is-new.js |
| CARDS | 28692 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28700 | 5 | — | 0420-what-is-new.js |
| closeNews | 28707 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28708 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28752 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28775 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28776 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28779 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28790 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28792 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28821 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28831 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28836 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28845 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28895 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28897 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28913 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28923 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28933 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28941 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28943 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28964 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28986 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29004 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29013 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29030 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29033 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29039 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29048 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29058 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29069 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29094 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29098 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29105 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29126 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29127 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29141 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29147 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29153 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29168 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29272 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29279 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29307 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29313 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29322 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29329 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29336 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29338 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29344 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29349 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29354 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29355 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29356 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29365 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29370 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29381 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29388 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29412 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29415 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29432 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29463 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29470 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29473 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29476 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29480 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29491 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29510 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29732 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29749 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29751 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29759 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29763 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29770 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29779 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29786 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29793 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29816 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29817 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29821 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29833 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29847 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29909 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29942 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30029 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30042 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30079 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30081 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30083 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30086 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30093 | 1 | — | 0440-everyday-calculations.js |
| grown | 30096 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30098 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30177 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30179 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30218 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30225 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30227 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30228 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30230 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30230 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30232 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30234 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30237 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30241 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30241 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30243 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30244 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30245 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30247 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30249 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30262 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30266 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30267 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30271 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30330 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30340 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30350 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30448 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30522 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30571 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30648 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30692 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30702 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30762 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30769 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30771 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30791 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30792 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30793 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30795 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30798 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30799 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30845 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30860 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30864 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30870 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30876 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30923 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30939 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30941 | 5 | — | 0460-statistics-1.js |
| statNum | 30947 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30962 | 5 | — | 0460-statistics-1.js |
| statVal | 30971 | 4 | — | 0460-statistics-1.js |
| statPlain | 30983 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30994 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31006 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31018 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31031 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31038 | 4 | — | 0460-statistics-1.js |
| statMedian | 31048 | 1 | — | 0460-statistics-1.js |
| statSum | 31052 | 5 | — | 0460-statistics-1.js |
| statOne | 31058 | 17 | — | 0460-statistics-1.js |
| allSame | 31078 | 1 | — | 0460-statistics-1.js |
| statLine | 31081 | 17 | — | 0460-statistics-1.js |
| statR2 | 31100 | 10 | — | 0460-statistics-1.js |
| statModels | 31111 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31231 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31245 | 1 | — | 0460-statistics-1.js |
| notePut | 31246 | 1 | — | 0460-statistics-1.js |
| noteSum | 31247 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31248 | 21 | — | 0460-statistics-1.js |
| slipKey | 31297 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31299 | 155 | — | 0460-statistics-1.js |
| importDecode | 31469 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31487 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31508 | 7 | — | 0460-statistics-1.js |
| importParse | 31516 | 33 | — | 0460-statistics-1.js |
| importFailText | 31549 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31562 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31577 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31653 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31677 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31683 | 2 | — | 0460-statistics-1.js |
| noteWord | 31687 | 1 | — | 0460-statistics-1.js |
| noteUses | 31689 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31703 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32392 | 9 | — | 0470-statistics-2.js |
| DISTS | 32402 | 7 | — | 0470-statistics-2.js |
| distCheck | 32411 | 7 | — | 0470-statistics-2.js |
| distPdf | 32419 | 14 | — | 0470-statistics-2.js |
| distMoments | 32454 | 7 | — | 0470-statistics-2.js |
| distRange | 32461 | 8 | — | 0470-statistics-2.js |
| distExpr | 32475 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32492 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32535 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32563 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32579 | 8 | — | 0470-statistics-2.js |
| tickNum | 32587 | 1 | — | 0470-statistics-2.js |
| binStep | 32591 | 10 | — | 0470-statistics-2.js |
| statPoly | 32602 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32623 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32625 | 1 | — | 0470-statistics-2.js |
| statsNow | 32631 | 1 | — | 0470-statistics-2.js |
| statsWith | 32638 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32650 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32673 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32687 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33438 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33444 | 5 | — | 0470-statistics-2.js |
| unitKind | 33459 | 1 | — | 0470-statistics-2.js |
| convUnits | 33462 | 1 | — | 0470-statistics-2.js |
| unitShort | 33464 | 1 | — | 0470-statistics-2.js |
| unitName | 33466 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33468 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33469 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33471 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33473 | 4 | — | 0470-statistics-2.js |
| plainText | 33483 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33485 | 6 | — | 0470-statistics-2.js |
| currencySign | 33492 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33499 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33501 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33504 | 1 | — | 0470-statistics-2.js |
| unitParts | 33506 | 12 | — | 0470-statistics-2.js |
| unitWords | 33519 | 1 | — | 0470-statistics-2.js |
| unitFind | 33521 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33543 | 33 | — | 0470-statistics-2.js |
| openConverter | 33578 | 5 | — | 0470-statistics-2.js |
| convertPane | 33590 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33597 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34058 | 1 | — | 0480-tools-1.js |
| toolMatches | 34059 | 6 | — | 0480-tools-1.js |
| toolTexts | 34070 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34083 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34092 | 4 | — | 0480-tools-1.js |
| toolMoment | 34101 | 1 | — | 0480-tools-1.js |
| toolCopy | 34102 | 1 | — | 0480-tools-1.js |
| toolKeep | 34103 | 1 | — | 0480-tools-1.js |
| toolMemo | 34105 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34106 | 1 | — | 0480-tools-1.js |
| itApi | 34107 | 8 | — | 0480-tools-1.js |
| loadCAD | 34116 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34122 | 4 | — | 0480-tools-1.js |
| cadApi | 34126 | 12 | — | 0480-tools-1.js |
| openCAD | 34138 | 4 | — | 0480-tools-1.js |
| pickCad | 34144 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34169 | 8 | — | 0480-tools-1.js |
| cadArrived | 34177 | 26 | — | 0480-tools-1.js |
| loadAR | 34204 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34207 | 4 | — | 0480-tools-1.js |
| arApi | 34213 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34220 | 3 | — | 0480-tools-1.js |
| loadTech | 34226 | 4 | — | 0480-tools-1.js |
| jsonOf | 34230 | 1 | — | 0480-tools-1.js |
| techApi | 34231 | 23 | — | 0480-tools-1.js |
| openTech | 34254 | 3 | — | 0480-tools-1.js |
| openToolLine | 34258 | 1 | — | 0480-tools-1.js |
| itKindOf | 34263 | 17 | — | 0480-tools-1.js |
| itWork | 34280 | 4 | — | 0480-tools-1.js |
| itPreview | 34285 | 8 | — | 0480-tools-1.js |
| itCommit | 34294 | 13 | — | 0480-tools-1.js |
| updateItBand | 34310 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34326 | 3 | — | 0480-tools-1.js |
| useTool | 34329 | 11 | — | 0480-tools-1.js |
| toolRow | 34340 | 5 | — | 0480-tools-1.js |
| openTools | 34345 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34411 | 2 | — | 0480-tools-1.js |
| PV | 34414 | 23 | — | 0480-tools-1.js |
| PHYS | 34439 | 146 | — | 0480-tools-1.js |
| sigDigits | 34586 | 8 | — | 0480-tools-1.js |
| sigRound | 34598 | 16 | — | 0480-tools-1.js |
| unitShow | 34615 | 1 | — | 0480-tools-1.js |
| supNum | 34616 | 1 | — | 0480-tools-1.js |
| unitDim | 34619 | 8 | — | 0480-tools-1.js |
| closedExpr | 34630 | 1 | — | 0480-tools-1.js |
| physValue | 34631 | 16 | — | 0480-tools-1.js |
| physParse | 34648 | 6 | — | 0480-tools-1.js |
| physAsk | 34667 | 1 | — | 0480-tools-1.js |
| physGate | 34669 | 21 | — | 0480-tools-1.js |
| physSolve | 34690 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34742 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34939 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34940 | 1 | — | 0480-tools-1.js |
| prRng | 34943 | 5 | — | 0480-tools-1.js |
| prGcd | 34948 | 1 | — | 0480-tools-1.js |
| prQ | 34949 | 1 | — | 0480-tools-1.js |
| prQtext | 34950 | 1 | — | 0480-tools-1.js |
| prPoly | 34953 | 9 | — | 0480-tools-1.js |
| prMake | 34963 | 75 | — | 0480-tools-1.js |
| prSteps | 35039 | 1 | — | 0480-tools-1.js |
| prAsk | 35040 | 6 | — | 0480-tools-1.js |
| prAnswer | 35047 | 8 | — | 0480-tools-1.js |
| prParts | 35056 | 7 | — | 0480-tools-1.js |
| prJudge | 35064 | 23 | — | 0480-tools-1.js |
| prHint | 35088 | 11 | — | 0480-tools-1.js |
| prRedo | 35099 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35100 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35101 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35105 | 2 | — | 0480-tools-1.js |
| prIsIT | 35107 | 1 | — | 0480-tools-1.js |
| prSub | 35108 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35109 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35110 | 76 | — | 0480-tools-1.js |
| prAskIT | 35186 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35212 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35224 | 18 | — | 0480-tools-1.js |
| prHintIT | 35243 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35271 | 32 | — | 0480-tools-1.js |
| itGoName | 35419 | 6 | — | 0490-tools-2.js |
| itGo | 35425 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35430 | 23 | — | 0490-tools-2.js |
| openITIndex | 35453 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35467 | 13 | — | 0490-tools-2.js |
| prPrint | 35480 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35490 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35600 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35684 | 1 | — | 0490-tools-2.js |
| cardOf | 35693 | 1 | — | 0490-tools-2.js |
| levelName | 35694 | 1 | — | 0490-tools-2.js |
| openLearn | 35695 | 30 | — | 0490-tools-2.js |
| cardGraph | 35726 | 37 | — | 0490-tools-2.js |
| cardExample | 35767 | 18 | — | 0490-tools-2.js |
| cardSection | 35785 | 1 | — | 0490-tools-2.js |
| symLearned | 35802 | 1 | — | 0490-tools-2.js |
| symDictInto | 35803 | 25 | — | 0490-tools-2.js |
| symExample | 35832 | 7 | — | 0490-tools-2.js |
| symSlider | 35840 | 28 | — | 0490-tools-2.js |
| openSymCard | 35869 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35896 | 33 | — | 0490-tools-2.js |
| openCard | 35930 | 34 | — | 0490-tools-2.js |
| autoArgs | 35965 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35966 | 27 | — | 0490-tools-2.js |
| keyWhere | 35997 | 8 | — | 0490-tools-2.js |
| howShown | 36005 | 1 | — | 0490-tools-2.js |
| howGo | 36006 | 1 | — | 0490-tools-2.js |
| howRow | 36007 | 9 | — | 0490-tools-2.js |
| cardForLine | 36017 | 24 | — | 0490-tools-2.js |
| cardKeys | 36042 | 1 | — | 0490-tools-2.js |
| cardHow | 36047 | 7 | — | 0490-tools-2.js |
| lsE | 36055 | 1 | — | 0490-tools-2.js |
| lsS | 36056 | 1 | — | 0490-tools-2.js |
| ownText | 36058 | 1 | — | 0490-tools-2.js |
| lessonFill | 36069 | 10 | — | 0490-tools-2.js |
| prHow | 36081 | 1 | — | 0490-tools-2.js |
| unitSheet | 36084 | 10 | — | 0490-tools-2.js |
| newestLine | 36097 | 1 | — | 0490-tools-2.js |
| openToolId | 36098 | 1 | — | 0490-tools-2.js |
| open3dTry | 36099 | 7 | — | 0490-tools-2.js |
| needLine | 36106 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36107 | 36 | — | 0490-tools-2.js |
| openAppCard | 36143 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36162 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36167 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36175 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36187 | 8 | — | 0500-lists.js |
| openLists | 36195 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36219 | 2 | — | 0510-result-actions.js |
| copyActs | 36221 | 1 | — | 0510-result-actions.js |
| valueSheet | 36222 | 6 | — | 0510-result-actions.js |
| resultSheet | 36236 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36249 | 7 | — | 0510-result-actions.js |
| keepResult | 36264 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36274 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36450 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36658 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36700 | 1 | — | 0520-settings.js |
| updateChips | 36701 | 12 | — | 0520-settings.js |
| fitBar | 36721 | 6 | — | 0520-settings.js |
| fitEntry | 36746 | 27 | — | 0520-settings.js |
| fieldInSight | 36775 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36785 | 10 | — | 0520-settings.js |
| precisionOther | 36796 | 6 | — | 0520-settings.js |
| cycle | 36802 | 7 | — | 0520-settings.js |
| quickNow | 36813 | 1 | — | 0520-settings.js |
| quickSheet | 36814 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36836 | 6 | — | 0520-settings.js |
| saveSettings | 36847 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36865 | 5 | — | 0530-about.js |
| shareApp | 36871 | 6 | — | 0530-about.js |
| sendFeedback | 36879 | 9 | — | 0530-about.js |
| openAbout | 36888 | 51 | — | 0530-about.js |
| loadLicenses | 36940 | 10 | — | 0530-about.js |
| openLicenses | 36950 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36979 | 1 | — | 0540-pro.js |
| proPrompt | 36985 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37022 | 5 | — | 0540-pro.js |
| openTerms | 37030 | 1 | — | 0540-pro.js |
| cautionLine | 37036 | 4 | — | 0540-pro.js |
| joinSentences | 37041 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37046 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37058 | 1 | — | 0540-pro.js |
| PRO_LINE | 37060 | 24 | — | 0540-pro.js |
| PRO_INFO | 37085 | 32 | — | 0540-pro.js |
| proFeatures | 37121 | 7 | — | 0540-pro.js |
| proIco | 37151 | 6 | — | 0540-pro.js |
| freeFeatures | 37158 | 6 | — | 0540-pro.js |
| openPro | 37164 | 7 | — | 0540-pro.js |
| proStrip | 37175 | 18 | — | 0540-pro.js |
| fillPro | 37193 | 78 | — | 0540-pro.js |
| buyPro | 37271 | 4 | — | 0540-pro.js |
| restorePro | 37275 | 5 | — | 0540-pro.js |
| proChanged | 37281 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37297 | 30 | — | 0550-export.js |
| plainNumber | 37332 | 4 | — | 0550-export.js |
| clearHistImport | 37344 | 4 | histImport | 0550-export.js |
| importHistory | 37348 | 6 | histImport | 0550-export.js |
| csvContext | 37369 | 6 | — | 0550-export.js |
| readContext | 37375 | 13 | — | 0550-export.js |
| mapSnapshot | 37388 | 1 | — | 0550-export.js |
| fitFormOk | 37393 | 1 | — | 0550-export.js |
| histArith | 37394 | 1 | — | 0550-export.js |
| histValueOk | 37395 | 1 | — | 0550-export.js |
| saysExact | 37398 | 1 | — | 0550-export.js |
| keptValueOk | 37399 | 1 | — | 0550-export.js |
| histDec | 37407 | 1 | — | 0550-export.js |
| histKindCell | 37415 | 1 | — | 0550-export.js |
| histValueCell | 37423 | 1 | — | 0550-export.js |
| histSolFits | 37426 | 9 | — | 0550-export.js |
| histValueFits | 37438 | 21 | — | 0550-export.js |
| histToolFromFile | 37463 | 15 | — | 0550-export.js |
| exprForm | 37482 | 1 | — | 0550-export.js |
| histKeyExpr | 37483 | 1 | — | 0550-export.js |
| histFromComma | 37485 | 7 | — | 0550-export.js |
| histFromFile | 37496 | 6 | — | 0550-export.js |
| histExprFromFile | 37505 | 4 | — | 0550-export.js |
| histMinute | 37511 | 1 | — | 0550-export.js |
| histFileSame | 37524 | 23 | — | 0550-export.js |
| histAnswerKey | 37550 | 6 | — | 0550-export.js |
| histSameLine | 37559 | 2 | — | 0550-export.js |
| renumberRead | 37565 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37580 | 6 | — | 0550-export.js |
| parseHistoryFile | 37587 | 94 | — | 0550-export.js |
| histCsvKey | 37706 | 1 | — | 0550-export.js |
| readHistoryFile | 37715 | 85 | histPinned | 0550-export.js |
| historyFileText | 37804 | 1 | — | 0550-export.js |
| exportHistory | 37807 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37831 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37836 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37844 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37854 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37860 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37869 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37887 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37917 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37940 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 37952 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 37963 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38001 | 7 | — | 0570-back-pause.js |
| resetKeys | 38012 | 5 | — | 0570-back-pause.js |
| resetSheet | 38017 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38042 | 12 | — | 0570-back-pause.js |
| undoReady | 38056 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38060 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38062 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38065 | 7 | — | 0570-back-pause.js |
| resetAll | 38072 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38102 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38111 | 23 | — | 0570-back-pause.js |
| defsOf | 38134 | 1 | — | 0570-back-pause.js |
| namesGone | 38136 | 10 | — | 0570-back-pause.js |
| putBackLater | 38149 | 7 | — | 0570-back-pause.js |
| lostSheet | 38158 | 10 | — | 0570-back-pause.js |
| resetUndo | 38168 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38229 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38238 | 4 | — | 0570-back-pause.js |
| plainObj | 38242 | 1 | — | 0570-back-pause.js |
| keptInner | 38244 | 1 | — | 0570-back-pause.js |
| nameOk | 38246 | 1 | — | 0570-back-pause.js |
| textOk | 38247 | 1 | — | 0570-back-pause.js |
| defVarOk | 38248 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38249 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38252 | 2 | — | 0570-back-pause.js |
| backupValue | 38255 | 57 | — | 0570-back-pause.js |
| backupCheck | 38315 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38364 | 4 | — | 0570-back-pause.js |
| utf8Size | 38389 | 10 | — | 0570-back-pause.js |
| megabytes | 38399 | 1 | — | 0570-back-pause.js |
| groupedInt | 38400 | 1 | — | 0570-back-pause.js |
| backupOver | 38402 | 35 | — | 0570-back-pause.js |
| backupData | 38438 | 24 | — | 0570-back-pause.js |
| backupExport | 38462 | 31 | — | 0570-back-pause.js |
| backupSaved | 38494 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38508 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38526 | 13 | — | 0570-back-pause.js |
| backupArrived | 38540 | 7 | — | 0570-back-pause.js |
| backupSheet | 38548 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38578 | 1 | — | 0570-back-pause.js |
| defineEach | 38580 | 13 | — | 0570-back-pause.js |
| backupApply | 38593 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38644 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38645 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38678 | 3 | — | 0580-boot.js |
| activeSkin | 38681 | 1 | — | 0580-boot.js |
| skinFace | 38683 | 6 | — | 0580-boot.js |
| openSettingAt | 38690 | 8 | — | 0580-boot.js |
| openThemes | 38699 | 5 | — | 0580-boot.js |
| closeSkinTip | 38709 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38710 | 21 | skinTip | 0580-boot.js |
| tellBars | 38734 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38744 | 7 | — | 0580-boot.js |
| addKeyHint | 38752 | 4 | — | 0580-boot.js |
| syncKeyHints | 38756 | 6 | — | 0580-boot.js |
| fitKeyHints | 38764 | 13 | — | 0580-boot.js |
| applyTheme | 38778 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38809 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38834 | 19 | — | 0580-boot.js |
| chooseLanguage | 38856 | 5 | — | 0580-boot.js |
| langAutoLabel | 38862 | 5 | — | 0580-boot.js |
| langAutoNote | 38867 | 1 | — | 0580-boot.js |
| setLanguage | 38868 | 25 | — | 0580-boot.js |
| boot | 38917 | 29 | — | 0580-boot.js |
| startupMark | 38951 | 8 | — | 0580-boot.js |
| startEngine | 38959 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
